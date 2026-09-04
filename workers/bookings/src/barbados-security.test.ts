/**
 * Barbados booking security / commercial gate tests (Phase 6C).
 * No live Stripe. Uses Worker preview mode + shared pricing authority.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./index";
import { LIVE_PAYMENTS_CODE_ENABLED, liveCheckoutBlock, bookingsAreEnabled } from "./live-gate";
import { assertStripeTestSecret, StripeModeError } from "./stripe-guard";
import { findBarbadosBookingProduct } from "../../../shared/destinations/barbados-products";
import {
  assertClientTotalMatches,
  calculateBookingQuote,
  statusAfterPaymentSuccess,
  validateCruise,
  validateCustomer,
} from "../../../shared/world-booking";

const previewEnv = {
  PAYMENTS_MODE: "preview",
  BOOKINGS_ENABLED: "true",
  CORS_ALLOWED_ORIGINS: "http://localhost:4321",
  SITE_BASE_URL: "http://localhost:4321",
} as unknown as Env;

function payload(
  sessionId: string,
  guests = { adults: 2, children: 0, infants: 0 },
  overrides: Record<string, unknown> = {},
) {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  const quote = calculateBookingQuote(product, guests);
  return {
    productId: "harrisons-cave-tour",
    bookingSessionId: sessionId,
    guests,
    customer: { name: "Alex Traveller", email: "alex@example.com", phone: "+447700900123" },
    cruise: {
      date: "2026-12-15",
      shipName: "Celebrity Beyond",
      shipSlug: "celebrity-beyond",
      cruiseLine: "Celebrity Cruises",
      isCustomShip: true,
      scheduleMatched: false,
    },
    confirmationAcknowledged: true,
    clientDisplayedTotalCents: quote.amountCents,
    ...overrides,
  };
}

function jsonReq(url: string, body: unknown) {
  return new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("LIVE_PAYMENTS_CODE_ENABLED is true for Barbados Phase 6H", () => {
  assert.equal(LIVE_PAYMENTS_CODE_ENABLED, true);
});

test("live checkout still blocked without unlock phrase", () => {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  const block = liveCheckoutBlock(
    {
      PAYMENTS_MODE: "live",
      LIVE_PAYMENTS_UNLOCK: "WRONG",
      BOOKINGS_ENABLED: "true",
      STRIPE_SECRET_KEY: "sk_live_fake",
      STRIPE_WEBHOOK_SECRET: "whsec_fake",
      SITE_BASE_URL: "https://barbadosshoreexcursion.com",
      DB: {} as D1Database,
    },
    product,
  );
  assert.ok(block);
  assert.equal(block?.code, "LIVE_UNLOCK_REQUIRED");
});

test("live checkout passes gate when unlock + live secret present", () => {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  const block = liveCheckoutBlock(
    {
      PAYMENTS_MODE: "live",
      LIVE_PAYMENTS_UNLOCK: "BARBADOS_LIVE_UNLOCK",
      BOOKINGS_ENABLED: "true",
      STRIPE_SECRET_KEY: "sk_live_fake",
      STRIPE_WEBHOOK_SECRET: "whsec_fake",
      SITE_BASE_URL: "https://barbadosshoreexcursion.com",
      DB: {} as D1Database,
    },
    product,
  );
  assert.equal(block, null);
});

test("BOOKINGS_ENABLED=false kill switch", () => {
  assert.equal(bookingsAreEnabled({ BOOKINGS_ENABLED: "false" }), false);
});

test("Harrison band prices: adult 14200, child 12200, infant 0", () => {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  assert.equal(product.pricing.adultAmount, 142);
  assert.equal(product.pricing.childAmount, 122);
  assert.equal(product.pricing.infantAmount, 0);
  assert.equal(Math.round(product.pricing.adultAmount! * 100), 14200);
  assert.equal(Math.round(product.pricing.childAmount! * 100), 12200);
  assert.equal(Math.round((product.pricing.infantAmount ?? 0) * 100), 0);
  assert.equal(product.capacity.maxGuestsPerBooking, 10);
  assert.equal(product.availability, "live");
  assert.equal(product.bookingMode, "request");
});

test("Harrison required pricing examples", () => {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  assert.equal(calculateBookingQuote(product, { adults: 1, children: 0, infants: 0 }).amountCents, 14200);
  assert.equal(calculateBookingQuote(product, { adults: 2, children: 0, infants: 0 }).amountCents, 28400);
  assert.equal(calculateBookingQuote(product, { adults: 2, children: 1, infants: 0 }).amountCents, 40600);
  assert.equal(calculateBookingQuote(product, { adults: 2, children: 2, infants: 0 }).amountCents, 52800);
  assert.equal(calculateBookingQuote(product, { adults: 2, children: 2, infants: 1 }).amountCents, 52800);
});

test("zero-adult Harrison booking rejected (approved rule)", () => {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  assert.throws(() => calculateBookingQuote(product, { adults: 0, children: 2, infants: 0 }));
});

test("max 10 guests ok; 11 guests rejected", () => {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  assert.doesNotThrow(() => calculateBookingQuote(product, { adults: 10, children: 0, infants: 0 }));
  assert.throws(() => calculateBookingQuote(product, { adults: 11, children: 0, infants: 0 }));
});

test("preview Worker records requested booking (payment ≠ confirmed)", async () => {
  const sessionId = `bb-sess-${Date.now()}`;
  const first = await worker.fetch(
    jsonReq("http://bookings.test/api/bookings/request", payload(sessionId, { adults: 2, children: 1, infants: 0 })),
    previewEnv,
  );
  const firstJson = (await first.json()) as { ok: boolean; status: string; reference: string };
  assert.equal(firstJson.ok, true);
  assert.equal(firstJson.status, "requested");
  assert.equal(statusAfterPaymentSuccess("request"), "requested");
  assert.match(firstJson.reference, /^W2BSE-/);
});

test("client price tampering rejected", async () => {
  const tampered = payload(`tamper-${Date.now()}`, { adults: 2, children: 0, infants: 0 }, { clientDisplayedTotalCents: 1 });
  const response = await worker.fetch(jsonReq("http://bookings.test/api/bookings/request", tampered), previewEnv);
  const data = (await response.json()) as { ok: boolean; code: string };
  assert.equal(data.ok, false);
  assert.equal(data.code, "PRICE");
});

test("unknown product rejected", async () => {
  const bad = payload(`unk-${Date.now()}`, { adults: 1, children: 0, infants: 0 }, { productId: "not-a-barbados-product" });
  const response = await worker.fetch(jsonReq("http://bookings.test/api/bookings/request", bad), previewEnv);
  const data = (await response.json()) as { ok: boolean; code: string };
  assert.equal(data.ok, false);
  assert.equal(data.code, "UNKNOWN_PRODUCT");
});

test("other products remain non-requestable (enquiry / comingSoon)", async () => {
  for (const id of ["barbados-fishing-charter", "barbados-beach-day", "mount-gay-rum-distillery-tour"]) {
    const product = findBarbadosBookingProduct(id)!;
    assert.notEqual(product.availability, "live");
    const bad = payload(`other-${id}-${Date.now()}`, { adults: 1, children: 0, infants: 0 }, { productId: id });
    const res = await worker.fetch(jsonReq("http://bookings.test/api/bookings/request", bad), previewEnv);
    const data = (await res.json()) as { ok: boolean; code: string };
    assert.equal(data.ok, false, id);
    assert.equal(data.code, "UNKNOWN_PRODUCT", id);
  }
});

test("zero guests / excess guests / missing fields", () => {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  assert.throws(() => calculateBookingQuote(product, { adults: 0, children: 0, infants: 0 }));
  assert.throws(() => calculateBookingQuote(product, { adults: 20, children: 0, infants: 0 }));
  assert.ok(validateCruise({ date: "nope", shipName: "Ship", shipSlug: "s", cruiseLine: "", isCustomShip: true, scheduleMatched: false }));
  assert.ok(validateCustomer({ name: "Alex Traveller", email: "bad", phone: "+447700900123" }));
  assert.equal(validateCustomer({ name: "Alex Traveller", email: "alex@example.com", phone: "+447700900123" }), null);
});

test("assertClientTotalMatches rejects mismatch", () => {
  const product = findBarbadosBookingProduct("harrisons-cave-tour")!;
  const quote = calculateBookingQuote(product, { adults: 2, children: 0, infants: 0 });
  assert.throws(() => assertClientTotalMatches(quote, quote.amountCents - 100));
});

test("assertStripeTestSecret rejects live keys", () => {
  assert.equal(assertStripeTestSecret("sk_test_abc123"), "sk_test_abc123");
  assert.throws(
    () => assertStripeTestSecret("sk_live_abc123"),
    (error: unknown) => error instanceof StripeModeError && error.code === "LIVE_KEY_REJECTED",
  );
});

test("checkout kill switch returns BOOKINGS_DISABLED", async () => {
  const env = { ...previewEnv, PAYMENTS_MODE: "test", BOOKINGS_ENABLED: "false", STRIPE_SECRET_KEY: "sk_test_x" } as unknown as Env;
  const response = await worker.fetch(jsonReq("http://bookings.test/api/bookings/checkout", payload(`kill-${Date.now()}`)), env);
  const data = (await response.json()) as { ok: boolean; code: string };
  assert.equal(data.ok, false);
  assert.equal(data.code, "BOOKINGS_DISABLED");
});

test("bad webhook signature rejected (missing header)", async () => {
  const env = {
    PAYMENTS_MODE: "test",
    STRIPE_SECRET_KEY: "sk_test_abc",
    STRIPE_WEBHOOK_SECRET: "whsec_test",
    BOOKINGS_ENABLED: "true",
  } as unknown as Env;
  const response = await worker.fetch(
    new Request("http://bookings.test/api/stripe/webhook", { method: "POST", body: "{}" }),
    env,
  );
  const data = (await response.json()) as { ok: boolean; code: string };
  assert.equal(response.status, 400);
  assert.equal(data.code, "SIGNATURE");
});

test("bad webhook signature rejected (invalid signature)", async () => {
  const env = {
    PAYMENTS_MODE: "test",
    STRIPE_SECRET_KEY: "sk_test_abc",
    STRIPE_WEBHOOK_SECRET: "whsec_test",
    BOOKINGS_ENABLED: "true",
  } as unknown as Env;
  const response = await worker.fetch(
    new Request("http://bookings.test/api/stripe/webhook", {
      method: "POST",
      headers: { "Stripe-Signature": "t=1,v1=deadbeef" },
      body: '{"id":"evt_test"}',
    }),
    env,
  );
  const data = (await response.json()) as { ok: boolean; code: string };
  assert.equal(response.status, 400);
  assert.equal(data.code, "SIGNATURE");
});

test("TEST_ONLY_EMAIL_OVERRIDE applies only in PAYMENTS_MODE=test", async () => {
  const { resolveOutboundRecipient } = await import("./email");
  const intended = "synthetic.customer@example.com";
  const override = "info@wowatour.com";

  const inTest = resolveOutboundRecipient(
    { PAYMENTS_MODE: "test", TEST_ONLY_EMAIL_OVERRIDE: override },
    intended,
  );
  assert.equal(inTest.to, override);
  assert.equal(inTest.overridden, true);

  const inLive = resolveOutboundRecipient(
    { PAYMENTS_MODE: "live", TEST_ONLY_EMAIL_OVERRIDE: override },
    intended,
  );
  assert.equal(inLive.to, intended);
  assert.equal(inLive.overridden, false);

  const inPreview = resolveOutboundRecipient(
    { PAYMENTS_MODE: "preview", TEST_ONLY_EMAIL_OVERRIDE: override },
    intended,
  );
  assert.equal(inPreview.to, intended);
  assert.equal(inPreview.overridden, false);

  const noOverride = resolveOutboundRecipient({ PAYMENTS_MODE: "test" }, intended);
  assert.equal(noOverride.to, intended);
  assert.equal(noOverride.overridden, false);
});
