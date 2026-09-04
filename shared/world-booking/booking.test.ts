/**
 * Shared booking engine tests — Barbados Harrison Phase 6C fixtures.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { findBarbadosBookingProduct } from "../destinations/barbados-products";
import { barbadosBookingCore } from "../destinations/barbados";
import {
  assertClientTotalMatches,
  calculateBookingQuote,
  createBookingReference,
  destinationBrandFromCore,
  requestedCustomerEmail,
  statusAfterPaymentSuccess,
  supplierRequestEmail,
  validateCruise,
  validateCustomer,
} from "./index";

const brand = destinationBrandFromCore(barbadosBookingCore);
const harrison = findBarbadosBookingProduct("harrisons-cave-tour");
assert.ok(harrison);

test("Harrison age bands: infant 0–2, child 3–11, adult 12+", () => {
  const infant = harrison!.ageBands.find((b) => b.id === "infant");
  const adult = harrison!.ageBands.find((b) => b.id === "adult");
  const child = harrison!.ageBands.find((b) => b.id === "child");
  assert.equal(infant?.minAge, 0);
  assert.equal(infant?.maxAge, 2);
  assert.equal(child?.minAge, 3);
  assert.equal(child?.maxAge, 11);
  assert.equal(adult?.minAge, 12);
  assert.equal(adult?.maxAge, null);
  // No child/adult overlap: child max 11, adult min 12
  assert.ok((child!.maxAge as number) < (adult!.minAge as number));
});

test("Harrison adult/child/infant USD pricing examples", () => {
  const cases: Array<{ g: { adults: number; children: number; infants: number }; cents: number }> = [
    { g: { adults: 1, children: 0, infants: 0 }, cents: 14200 },
    { g: { adults: 2, children: 0, infants: 0 }, cents: 28400 },
    { g: { adults: 2, children: 1, infants: 0 }, cents: 40600 },
    { g: { adults: 2, children: 2, infants: 0 }, cents: 52800 },
    { g: { adults: 2, children: 2, infants: 1 }, cents: 52800 },
  ];
  for (const c of cases) {
    const quote = calculateBookingQuote(harrison!, c.g);
    assert.equal(quote.currency, "USD");
    assert.equal(quote.amountCents, c.cents, JSON.stringify(c.g));
  }
});

test("Harrison max 10 guests accepted; 11 rejected; zero adults rejected", () => {
  assert.doesNotThrow(() =>
    calculateBookingQuote(harrison!, { adults: 8, children: 1, infants: 1 }),
  );
  assert.throws(() => calculateBookingQuote(harrison!, { adults: 9, children: 1, infants: 1 }));
  assert.throws(() => calculateBookingQuote(harrison!, { adults: 0, children: 1, infants: 0 }));
});

test("client total must match server quote", () => {
  const quote = calculateBookingQuote(harrison!, { adults: 2, children: 1, infants: 0 });
  assert.doesNotThrow(() => assertClientTotalMatches(quote, 40600));
  assert.throws(() => assertClientTotalMatches(quote, 1));
});

test("payment success status is requested not confirmed", () => {
  assert.equal(statusAfterPaymentSuccess("request"), "requested");
});

test("booking references use Barbados prefix", () => {
  assert.match(createBookingReference(barbadosBookingCore), /^W2BSE-/);
});

test("customer and cruise validation", () => {
  assert.equal(
    validateCustomer({ name: "Alex Traveller", email: "alex@example.com", phone: "+447700900123" }),
    null,
  );
  assert.ok(validateCustomer({ name: "A", email: "x", phone: "1" }));
  assert.equal(
    validateCruise({
      date: "2026-12-15",
      shipName: "Celebrity Beyond",
      shipSlug: "celebrity-beyond",
      cruiseLine: "Celebrity",
      isCustomShip: true,
      scheduleMatched: false,
    }),
    null,
  );
});

test("request receipt email is truthful (payment ≠ confirmed)", () => {
  const mail = requestedCustomerEmail({
    reference: "W2BSE-TESTTEST",
    product: harrison!,
    cruise: {
      date: "2026-12-15",
      shipName: "Celebrity Beyond",
      shipSlug: "celebrity-beyond",
      cruiseLine: "Celebrity",
      isCustomShip: true,
      scheduleMatched: false,
    },
    guests: { adults: 2, children: 1, infants: 0 },
    amountLabel: "US$406.00",
    customerName: "Alex Traveller",
    brand,
  });
  assert.match(mail.subject, /received your excursion request/i);
  assert.match(mail.shell.introParagraphs.join("\n"), /arranging your excursion/i);
  assert.equal(mail.shell.statusTone, "awaiting");
  assert.doesNotMatch(mail.shell.introParagraphs.join("\n"), /shoreexcursionsgroup|SEG affiliate/i);
});

test("ops email includes INTERNAL SEG fulfilment ref", () => {
  const email = supplierRequestEmail({
    reference: "W2BSE-TESTTEST",
    product: harrison!,
    cruise: {
      date: "2026-12-15",
      shipName: "Celebrity Beyond",
      shipSlug: "celebrity-beyond",
      cruiseLine: "Celebrity",
      isCustomShip: true,
      scheduleMatched: false,
    },
    guests: { adults: 2, children: 1, infants: 0 },
    customer: { name: "Alex Traveller", email: "alex@example.com", phone: "+447700900123" },
    amountLabel: "US$406.00",
  });
  assert.match(email.subject, /ACTION REQUIRED — booking request/);
  assert.match(email.body, /Adults:\n2|Adults\n2/);
  assert.match(email.body, /Children:\n1|Children\n1/);
  assert.match(email.body, /cabrcave|INTERNAL supply/i);
  assert.match(email.body, /SEG affiliate|manual/i);
  assert.match(email.body, /payment alone is not confirmation/i);
});
