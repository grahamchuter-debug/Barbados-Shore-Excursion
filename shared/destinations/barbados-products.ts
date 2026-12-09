import { barbadosBookingCore } from "./barbados";
import type { AgeBand, BookableProductConfig, ProductCapacity, ProductPricing } from "../world-booking/types";

/**
 * Operational routing: Wow A Tour ops mailbox for Graham’s manual fulfilment.
 * Public customers never see SEG. Graham places corresponding bookings via his
 * established SEG affiliate / white-label account using internal supply refs.
 * Architecture stays supplier-agnostic (SEG → direct local supplier later).
 */
const OPERATIONS = {
  id: "wow-a-tour-operations",
  displayName: "Wow A Tour",
  notificationEmail: "info@wowatour.com",
  routingStatus: "production_ready" as const,
};

const REQUEST_SETTLEMENT = "charge_refund" as const;

/**
 * Preview capacity for products without Graham-approved guest caps.
 */
const PREVIEW_CAPACITY: ProductCapacity = {
  minGuests: 1,
  maxGuestsPerBooking: 8,
  maxGuestsPerBookingSource: "preview_unapproved",
  supplierGroupSize: null,
  maxGuestsPerGuide: null,
};

/**
 * Harrison's Cave — Graham-confirmed max 10 guests (Phase 6C).
 * "At least one adult" is a TEST safety rule — flag for LIVE confirmation.
 */
const HARRISON_CAPACITY: ProductCapacity = {
  minGuests: 1,
  maxGuestsPerBooking: 10,
  maxGuestsPerBookingSource: "approved",
  supplierGroupSize: null,
  maxGuestsPerGuide: null,
};

/**
 * Harrison age bands (Phase 6G — Graham-approved).
 * Infant 0–2 inclusive · Child 3–11 inclusive · Adult 12+.
 * Age 12 is Adult. No child/adult overlap.
 */
const HARRISON_AGE_BANDS: readonly AgeBand[] = [
  { id: "adult", label: "Adults (12+)", minAge: 12, maxAge: null, pricingStatus: "priced" },
  { id: "child", label: "Children (3–11)", minAge: 3, maxAge: 11, pricingStatus: "priced" },
  { id: "infant", label: "Infants (0–2)", minAge: 0, maxAge: 2, pricingStatus: "not_sold" },
];

const LEGACY_AGE_BANDS: readonly AgeBand[] = [
  { id: "adult", label: "Adults", minAge: null, maxAge: null, pricingStatus: "needs_confirmation" },
  { id: "child", label: "Children", minAge: null, maxAge: null, pricingStatus: "needs_confirmation" },
  { id: "infant", label: "Infants", minAge: null, maxAge: null, pricingStatus: "needs_confirmation" },
];

/**
 * Legacy products still use provisional flat majors — NOT verified for checkout.
 */
function provisionalFlatUsd(pricePerGuestMajor: number): ProductPricing {
  return {
    model: "flat_per_guest",
    currency: "USD",
    pricePerGuest: pricePerGuestMajor,
    adultAmount: pricePerGuestMajor,
    childAmount: pricePerGuestMajor,
    childPricingStatus: "needs_confirmation",
    infantAmount: pricePerGuestMajor,
    infantPricingStatus: "needs_confirmation",
    pricingNeedsConfirmation: true,
  };
}

/**
 * Harrison Phase 6C — SEG gross / Barbados proposed selling prices (USD major).
 * Stripe minor units: adult 14200, child 12200, infant 0.
 * SEG net fulfilment cost remains UNKNOWN.
 */
function harrisonAdultChildUsd(): ProductPricing {
  return {
    model: "adult_child",
    currency: "USD",
    pricePerGuest: null,
    adultAmount: 142,
    childAmount: 122,
    childPricingStatus: "priced",
    infantAmount: null,
    infantPricingStatus: "not_sold",
    pricingNeedsConfirmation: false,
  };
}

const SHARED_PENDING = [
  "Selling price not Graham-verified — LEGACY display only. Do not enable checkout.",
  "Child/infant differentials unknown.",
  "Cancellation/refund customer terms need Graham/ChatGPT approval.",
  "Fulfilment is manual via Graham’s established SEG affiliate route; payment ≠ excursion confirmed.",
  "SEG URLs are INTERNAL supply references only — not customer checkout.",
] as const;

const HARRISON_PENDING = [
  "Age bands APPROVED: Infant 0–2 · Child 3–11 · Adult 12+ (age 12 is adult).",
  "At least one adult per booking: APPROVED — enforced server-side.",
  "Max 10 guests per booking: APPROVED.",
  "Customer cancellation APPROVED: free up to 7 days before excursion; within 7 days non-refundable.",
  "Unable to confirm after payment: full refund (separate from customer cancellation).",
  "SEG net fulfilment cost UNKNOWN — Barbados exact margin UNKNOWN — do not invent or estimate.",
  "LIVE_PAYMENTS_CODE_ENABLED remains false until Phase 6H controlled live unlock.",
  "Fulfilment: Graham places corresponding booking via established SEG affiliate / white-label route (INTERNAL).",
  "Payment received ≠ excursion confirmed.",
  "Product/fulfilment fields stay config-driven for future central Wow A Tour back office (do not hard-code destination ops into platform code).",
] as const;



type ProductDraft = {
  id: string;
  slug: string;
  name: string;
  durationLabel: string;
  productPath: string;
  provisionalMajor: number | null;
  availability: BookableProductConfig["availability"];
  capacity: ProductCapacity;
  supplyNotes: readonly string[];
};

const OTHER_DRAFTS: readonly ProductDraft[] = [
  {
    id: "barbados-beach-day",
    slug: "barbados-beach-day",
    name: "Barbados Beach Day",
    durationLabel: "6 Hours",
    productPath: "/barbados-beach-day",
    provisionalMajor: 69,
    availability: "comingSoon",
    capacity: PREVIEW_CAPACITY,
    supplyNotes: [
      "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/barbados-beach-day/cabrbeach",
      "Legacy display $69 — not configured for checkout.",
    ],
  },
  {
    id: "highlights-of-barbados",
    slug: "highlights-of-barbados",
    name: "Highlights of Barbados",
    durationLabel: "4 Hours",
    productPath: "/highlights-of-barbados",
    provisionalMajor: 98,
    availability: "comingSoon",
    capacity: PREVIEW_CAPACITY,
    supplyNotes: [
      "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/highlights-of-barbados/cabrhigh",
      "Legacy display $98 — not configured for checkout.",
    ],
  },
  {
    id: "bajan-paradise",
    slug: "bajan-paradise",
    name: "Bajan Paradise",
    durationLabel: "6 Hours 30 Minutes",
    productPath: "/bajan-paradise",
    provisionalMajor: 119,
    availability: "comingSoon",
    capacity: PREVIEW_CAPACITY,
    supplyNotes: [
      "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/bajan-paradise-barbados/cabrparadise",
      "Legacy display $119 — not configured for checkout.",
    ],
  },
  {
    id: "discover-scuba-barbados",
    slug: "discover-scuba-barbados",
    name: "Discover Scuba Barbados",
    durationLabel: "4 Hours 30 Minutes",
    productPath: "/discover-scuba-barbados",
    provisionalMajor: 183,
    availability: "comingSoon",
    capacity: PREVIEW_CAPACITY,
    supplyNotes: [
      "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/discover-scuba-barbados/cabrscuba",
      "Legacy display $183 — not configured for checkout.",
    ],
  },
  {
    id: "barbados-fishing-charter",
    slug: "barbados-fishing-charter",
    name: "Barbados Fishing Charter",
    durationLabel: "5 Hours",
    productPath: "/barbados-fishing-charter",
    provisionalMajor: null,
    availability: "enquiryOnly",
    capacity: {
      minGuests: 1,
      maxGuestsPerBooking: 6,
      maxGuestsPerBookingSource: "preview_unapproved",
      supplierGroupSize: null,
      maxGuestsPerGuide: null,
    },
    supplyNotes: [
      "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/private-half-day-deep-sea-fishing-charter-barbados/cabrfish",
      "Private charter pricing incomplete for checkout.",
    ],
  },
  {
    id: "barbados-food-and-heritage-tour",
    slug: "barbados-food-and-heritage-tour",
    name: "Barbados Food and Heritage Tour",
    durationLabel: "2 Hours 30 Minutes",
    productPath: "/barbados-food-and-heritage-tour",
    provisionalMajor: 93,
    availability: "comingSoon",
    capacity: PREVIEW_CAPACITY,
    supplyNotes: [
      "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/food-and-heritage-tour-barbados/cabrfood",
      "Legacy display $93 — not configured for checkout.",
    ],
  },
  {
    id: "carlisle-bay-beach-and-snorkel",
    slug: "carlisle-bay-beach-and-snorkel",
    name: "Carlisle Bay Beach and Snorkel",
    durationLabel: "6 Hours",
    productPath: "/carlisle-bay-beach-and-snorkel",
    provisionalMajor: 129,
    availability: "comingSoon",
    capacity: PREVIEW_CAPACITY,
    supplyNotes: [
      "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/barbados-beach-day-and-turtle-swim/cabrturtle",
      "Shares SEG SKU with swim-with-turtles-tour — confirm mapping before enablement.",
    ],
  },
  {
    id: "swim-with-turtles-tour",
    slug: "swim-with-turtles-tour",
    name: "Swim with Turtles Barbados",
    durationLabel: "6 Hours",
    productPath: "/swim-with-turtles-tour",
    provisionalMajor: 129,
    availability: "comingSoon",
    capacity: PREVIEW_CAPACITY,
    supplyNotes: [
      "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/barbados-beach-day-and-turtle-swim/cabrturtle",
      "Shares SEG SKU with carlisle-bay-beach-and-snorkel — confirm mapping before enablement.",
    ],
  },
  {
    id: "mount-gay-rum-distillery-tour",
    slug: "mount-gay-rum-distillery-tour",
    name: "Mount Gay Rum Distillery Tour",
    durationLabel: "1–4 Hours (varies by package)",
    productPath: "/mount-gay-rum-distillery-tour",
    provisionalMajor: null,
    availability: "enquiryOnly",
    capacity: PREVIEW_CAPACITY,
    supplyNotes: [
      "INTERNAL SUPPLY REF (port hub, not product SKU): https://www.shoreexcursionsgroup.com/port/barbados-shore-excursions",
      "Need specific SEG product URL before fulfilment-ready.",
    ],
  },
];

const HARRISON_PRODUCT: BookableProductConfig = {
  id: "harrisons-cave-tour",
  destinationId: barbadosBookingCore.id,
  slug: "harrisons-cave-tour",
  name: "Harrison's Cave Tour",
  durationLabel: "3 Hours",
  bookingMode: "request",
  availability: "live",
  bookingPath: "/book/harrisons-cave-tour",
  receivedPath: "/book/harrisons-cave-tour/received",
  confirmedPath: "/book/harrisons-cave-tour/received",
  productPath: "/harrisons-cave-tour",
  pricing: harrisonAdultChildUsd(),
  ageBands: HARRISON_AGE_BANDS,
  capacity: HARRISON_CAPACITY,
  requiredCustomerFields: ["name", "email", "phone"],
  supplier: OPERATIONS,
  paymentSettlement: REQUEST_SETTLEMENT,
  schedulePortSlug: "barbados",
  pendingCommercialRules: [...HARRISON_PENDING],
  supplierReferenceNotes: [
    "INTERNAL SUPPLY REF: https://www.shoreexcursionsgroup.com/tour/harrisons-cave-barbados/cabrcave",
    "INTERNAL SEG CODE: cabrcave",
    "Fulfilment: place via established SEG affiliate / white-label route (manual — do not automate).",
    "SEG gross / Barbados proposed: Adult USD 142 · Child USD 122 · Infant USD 0.",
    "Age bands: Adult 12+ · Child 3–11 · Infant 0–2 inclusive.",
    "SEG net fulfilment cost: UNKNOWN. Barbados exact margin: UNKNOWN. Do not estimate.",
    "Customer cancellation: Free cancellation up to 7 days before your excursion. Cancellations made within 7 days of departure are non-refundable.",
    "Unable to confirm after payment: full refund.",
  ],
};

const LIVE_RETAIL: Record<string, { name: string; duration: string; adult: number; child: number; infantsFree: boolean; adultLabel: string; childLabel: string }> = {
  "swim-with-turtles-tour": {
    name: "Barbados Beach Day & Turtle Swim",
    duration: "6 hours",
    adult: 139,
    child: 76,
    infantsFree: false,
    adultLabel: "Adults (13+)",
    childLabel: "Children (3–12)",
  },
  "highlights-of-barbados": {
    name: "Small Group Highlights of Barbados",
    duration: "4 hours",
    adult: 120,
    child: 77,
    infantsFree: false,
    adultLabel: "Adults (13+)",
    childLabel: "Children (3–12)",
  },
  "barbados-beach-day": {
    name: "Carlisle Bay Beach Day",
    duration: "6 hours",
    adult: 76,
    child: 54,
    infantsFree: true,
    adultLabel: "Adults (13+)",
    childLabel: "Children (3–12)",
  },
  "bajan-paradise": {
    name: "Bajan Paradise: Small Group Island & Beach Experience",
    duration: "6 hours 30 minutes",
    adult: 121,
    child: 98,
    infantsFree: false,
    adultLabel: "Adults (13+)",
    childLabel: "Children (3–12)",
  },
};

function toLegacyProduct(draft: ProductDraft): BookableProductConfig {
  const live = LIVE_RETAIL[draft.id];
  const pricing = live
    ? {
        model: "adult_child" as const,
        currency: "USD" as const,
        pricePerGuest: null,
        adultAmount: live.adult,
        childAmount: live.child,
        childPricingStatus: "priced" as const,
        infantAmount: live.infantsFree ? 0 : null,
        infantPricingStatus: live.infantsFree ? ("priced" as const) : ("not_sold" as const),
        pricingNeedsConfirmation: false,
      }
    : draft.provisionalMajor == null
      ? provisionalFlatUsd(0)
      : provisionalFlatUsd(draft.provisionalMajor);

  return {
    id: draft.id,
    destinationId: barbadosBookingCore.id,
    slug: draft.slug,
    name: live?.name ?? draft.name,
    durationLabel: live?.duration ?? draft.durationLabel,
    bookingMode: draft.availability === "enquiryOnly" ? "enquire" : "request",
    availability: live ? "live" : draft.availability,
    bookingPath: `/book/${draft.slug}`,
    receivedPath: `/book/${draft.slug}/received`,
    confirmedPath: `/book/${draft.slug}/received`,
    productPath: draft.productPath,
    pricing,
    ageBands: live
      ? [
          { id: "adult", label: live.adultLabel, minAge: 13, maxAge: null, pricingStatus: "priced" },
          { id: "child", label: live.childLabel, minAge: 3, maxAge: 12, pricingStatus: "priced" },
          { id: "infant", label: "Infants (0–2)", minAge: 0, maxAge: 2, pricingStatus: live.infantsFree ? "priced" : "not_sold" },
        ]
      : LEGACY_AGE_BANDS,
    capacity: live
      ? { ...draft.capacity, maxGuestsPerBooking: 8, maxGuestsPerBookingSource: "approved" }
      : draft.capacity,
    requiredCustomerFields: ["name", "email", "phone"],
    supplier: OPERATIONS,
    paymentSettlement: REQUEST_SETTLEMENT,
    schedulePortSlug: "barbados",
    pendingCommercialRules: [...SHARED_PENDING],
    supplierReferenceNotes: [...draft.supplyNotes],
  };
}

export const BARBADOS_BOOKING_PRODUCTS: readonly BookableProductConfig[] = [
  HARRISON_PRODUCT,
  ...OTHER_DRAFTS.map(toLegacyProduct),
];

export function findBarbadosBookingProduct(productId: string): BookableProductConfig | undefined {
  return BARBADOS_BOOKING_PRODUCTS.find((p) => p.id === productId || p.slug === productId);
}

/** Graham-approved Harrison customer cancellation / refund wording (Phase 6G). Do not embellish. */
export const HARRISON_CANCELLATION_COPY = {
  /** Customer cancellation (Graham-approved exact sentence). */
  customerCancellation:
    "Free cancellation up to 7 days before your excursion. Cancellations made within 7 days of departure are non-refundable. If we are unable to confirm your excursion after payment, you will receive a full refund.",
  freeWindow: "Free cancellation up to 7 days before your excursion.",
  insideWindow: "Cancellations made within 7 days of departure are non-refundable.",
  unableToConfirm: "If we are unable to confirm your excursion after payment, you will receive a full refund.",
  paymentNotConfirmation:
    "After payment, we'll arrange your excursion and send your confirmation as soon as it is confirmed. Payment does not mean the excursion is confirmed yet.",
} as const;

/**
 * Future central Wow A Tour back office (Oct–Dec 2026) — NOT built in Phase 6C.
 * Barbados keeps product/fulfilment as destination configuration so later records can hold
 * selling price, supplier, net cost, margin, fulfilment route, cut-offs, voucher rules, and
 * fulfilmentMode: MANUAL | AI_ASSISTED | AUTOMATED without rewriting public URLs/checkout.
 */
export type FutureFulfilmentMode = "MANUAL" | "AI_ASSISTED" | "AUTOMATED";
