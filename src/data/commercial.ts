/**
 * Public commercial status + INTERNAL supply mapping for Barbados products.
 *
 * Graham clarification (Phase 6B): SEG affiliate / white-label is the approved
 * INITIAL INTERNAL fulfilment route (manual placement by Graham). SEG must never
 * be the public customer checkout destination.
 */

export type PublicBookingStatus =
  | "EDITORIAL_ONLY"
  | "BOOKING_PREVIEW"
  | "PRODUCTION_READY_LOCKED"
  | "BOOKING_ENABLED";

export type SellingPriceStatus =
  | "VERIFIED_SELLING_PRICE"
  | "LEGACY_DISPLAY_PRICE"
  | "UNKNOWN"
  | "NEEDS_GRAHAM_DECISION";

export type CommercialProduct = {
  productId: string;
  slug: string;
  name: string;
  publicUrl: string;
  displayPrice: string;
  salePrice: string | null;
  sellingPriceStatus: SellingPriceStatus;
  /** Candidate Stripe major units if ever enabled — null when incomplete. */
  candidateAdultUsd: number | null;
  candidateChildUsd?: number | null;
  candidateInfantUsd?: number | null;
  adultPriceKnown: boolean;
  childPriceKnown: boolean;
  infantPriceKnown: boolean;
  ageBandsKnown: boolean;
  /** Confirmed infant inclusive ages when known; adult/child boundary may still be unknown. */
  infantAgeBand?: { minAge: number; maxAge: number } | null;
  duration: string;
  /** INTERNAL ONLY — never render in customer CTAs or emails. */
  internalSegReference: string;
  segCode?: string;
  segGrossAdultUsd?: number | null;
  segGrossChildUsd?: number | null;
  segGrossInfantUsd?: number | null;
  segNetFulfilmentCostKnown?: boolean;
  barbadosExactMarginKnown?: boolean;
  /** Graham’s established SEG affiliate route can place this product SKU. */
  segFulfilmentRouteReady: boolean;
  /** Practical for Graham to fulfil manually after Barbados payment. */
  manualFulfilmentPractical: boolean;
  publicBookingStatus: PublicBookingStatus;
  maxGuestsKnown: boolean;
  minGuestsKnown: boolean;
  maxGuestsPerBooking?: number | null;
  cancellationKnown: boolean;
  cancellationSummary?: string;
  bookingDataComplete: boolean;
  recommendedStatus: "READY_FOR_TEST" | "NEEDS_COMMERCIAL_DATA" | "EDITORIAL_ONLY";
  confidence: "high" | "medium" | "low";
  notes: string;
};

export const COMMERCIAL_PRODUCTS: readonly CommercialProduct[] = [
  {
    productId: "harrisons-cave-tour",
    slug: "harrisons-cave-tour",
    name: "Harrison's Cave Tour",
    publicUrl: "/harrisons-cave-tour/",
    displayPrice: "Adults (12+) $142 · Children (3–11) $122",
    salePrice: null,
    sellingPriceStatus: "VERIFIED_SELLING_PRICE",
    candidateAdultUsd: 142,
    candidateChildUsd: 122,
    candidateInfantUsd: 0,
    adultPriceKnown: true,
    childPriceKnown: true,
    infantPriceKnown: false,
    ageBandsKnown: true,
    infantAgeBand: { minAge: 0, maxAge: 2 },
    duration: "3 Hours",
    internalSegReference: "https://www.shoreexcursionsgroup.com/tour/harrisons-cave-barbados/cabrcave",
    segCode: "cabrcave",
    segGrossAdultUsd: 142,
    segGrossChildUsd: 122,
    segGrossInfantUsd: 0,
    segNetFulfilmentCostKnown: false,
    barbadosExactMarginKnown: false,
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: true,
    publicBookingStatus: "BOOKING_ENABLED",
    maxGuestsKnown: true,
    minGuestsKnown: true,
    maxGuestsPerBooking: 10,
    cancellationKnown: true,
    cancellationSummary:
      "Free cancellation up to 7 days before your excursion. Cancellations made within 7 days of departure are non-refundable. If we are unable to confirm your excursion after payment, you will receive a full refund.",
    bookingDataComplete: true,
    recommendedStatus: "READY_FOR_TEST",
    confidence: "high",
    notes:
      "Phase 6H BOOKING_ENABLED — controlled live unlock. Ages Adult 12+ / Child 3–11 / Infant 0–2. ≥1 adult · max 10. Cancel wording approved. SEG net UNKNOWN. Margin UNKNOWN. Other nine remain EDITORIAL_ONLY.",
  },
  {
    productId: "barbados-beach-day",
    slug: "barbados-beach-day",
    name: "Barbados Beach Day",
    publicUrl: "/barbados-beach-day/",
    displayPrice: "Adults (13+) $76",
    salePrice: null,
    sellingPriceStatus: "LEGACY_DISPLAY_PRICE",
    candidateAdultUsd: 69,
    adultPriceKnown: false,
    childPriceKnown: false,
    infantPriceKnown: false,
    ageBandsKnown: false,
    duration: "6 Hours",
    internalSegReference: "https://www.shoreexcursionsgroup.com/tour/barbados-beach-day/cabrbeach",
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: true,
    publicBookingStatus: "BOOKING_ENABLED",
    maxGuestsKnown: true,
    minGuestsKnown: true,
    cancellationKnown: true,
    bookingDataComplete: true,
    recommendedStatus: "READY_FOR_TEST",
    confidence: "high",
    notes: "Retail verified 9 December 2026 from the current supplier page, then the approved 10 percent rule. Adults 13+ $76, children 3–12 $54. The supplier page states children under 3 are free.",
  },
  {
    productId: "highlights-of-barbados",
    slug: "highlights-of-barbados",
    name: "Highlights of Barbados",
    publicUrl: "/highlights-of-barbados/",
    displayPrice: "Adults (13+) $120",
    salePrice: null,
    sellingPriceStatus: "LEGACY_DISPLAY_PRICE",
    candidateAdultUsd: 98,
    adultPriceKnown: false,
    childPriceKnown: false,
    infantPriceKnown: false,
    ageBandsKnown: false,
    duration: "4 Hours",
    internalSegReference: "https://www.shoreexcursionsgroup.com/tour/highlights-of-barbados/cabrhigh",
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: true,
    publicBookingStatus: "BOOKING_ENABLED",
    maxGuestsKnown: true,
    minGuestsKnown: true,
    cancellationKnown: true,
    bookingDataComplete: true,
    recommendedStatus: "READY_FOR_TEST",
    confidence: "high",
    notes: "Retail verified 9 December 2026. Adults 13+ $120, children 3–12 $77. Infants are not booked online.",
  },
  {
    productId: "bajan-paradise",
    slug: "bajan-paradise",
    name: "Bajan Paradise",
    publicUrl: "/bajan-paradise/",
    displayPrice: "Adults (13+) $121",
    salePrice: null,
    sellingPriceStatus: "LEGACY_DISPLAY_PRICE",
    candidateAdultUsd: 119,
    adultPriceKnown: false,
    childPriceKnown: false,
    infantPriceKnown: false,
    ageBandsKnown: false,
    duration: "6 Hours 30 Minutes",
    internalSegReference: "https://www.shoreexcursionsgroup.com/tour/bajan-paradise-barbados/cabrparadise",
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: true,
    publicBookingStatus: "BOOKING_ENABLED",
    maxGuestsKnown: true,
    minGuestsKnown: true,
    cancellationKnown: true,
    bookingDataComplete: true,
    recommendedStatus: "READY_FOR_TEST",
    confidence: "high",
    notes: "Retail verified 9 December 2026. Adults 13+ $121, children 3–12 $98. Infants are not booked online.",
  },
  {
    productId: "discover-scuba-barbados",
    slug: "discover-scuba-barbados",
    name: "Discover Scuba Barbados",
    publicUrl: "/discover-scuba-barbados/",
    displayPrice: "$183",
    salePrice: null,
    sellingPriceStatus: "LEGACY_DISPLAY_PRICE",
    candidateAdultUsd: 183,
    adultPriceKnown: false,
    childPriceKnown: false,
    infantPriceKnown: false,
    ageBandsKnown: false,
    duration: "4 Hours 30 Minutes",
    internalSegReference: "https://www.shoreexcursionsgroup.com/tour/discover-scuba-barbados/cabrscuba",
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: true,
    publicBookingStatus: "EDITORIAL_ONLY",
    maxGuestsKnown: false,
    minGuestsKnown: false,
    cancellationKnown: false,
    bookingDataComplete: false,
    recommendedStatus: "NEEDS_COMMERCIAL_DATA",
    confidence: "low",
    notes: "SEG SKU known. May need fitness/waiver handling before payment enablement.",
  },
  {
    productId: "barbados-fishing-charter",
    slug: "barbados-fishing-charter",
    name: "Barbados Fishing Charter",
    publicUrl: "/barbados-fishing-charter/",
    displayPrice: "From $1,071",
    salePrice: null,
    sellingPriceStatus: "UNKNOWN",
    candidateAdultUsd: null,
    adultPriceKnown: false,
    childPriceKnown: false,
    infantPriceKnown: false,
    ageBandsKnown: false,
    duration: "5 Hours",
    internalSegReference:
      "https://www.shoreexcursionsgroup.com/tour/private-half-day-deep-sea-fishing-charter-barbados/cabrfish",
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: true,
    publicBookingStatus: "EDITORIAL_ONLY",
    maxGuestsKnown: false,
    minGuestsKnown: false,
    cancellationKnown: false,
    bookingDataComplete: false,
    recommendedStatus: "EDITORIAL_ONLY",
    confidence: "low",
    notes:
      "SEG private charter SKU known — fulfilment practical, but 'from' pricing unsuitable for flat guest checkout without Graham rules.",
  },
  {
    productId: "barbados-food-and-heritage-tour",
    slug: "barbados-food-and-heritage-tour",
    name: "Barbados Food and Heritage Tour",
    publicUrl: "/barbados-food-and-heritage-tour/",
    displayPrice: "$93",
    salePrice: null,
    sellingPriceStatus: "LEGACY_DISPLAY_PRICE",
    candidateAdultUsd: 93,
    adultPriceKnown: false,
    childPriceKnown: false,
    infantPriceKnown: false,
    ageBandsKnown: false,
    duration: "2 Hours 30 Minutes",
    internalSegReference: "https://www.shoreexcursionsgroup.com/tour/food-and-heritage-tour-barbados/cabrfood",
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: true,
    publicBookingStatus: "EDITORIAL_ONLY",
    maxGuestsKnown: false,
    minGuestsKnown: false,
    cancellationKnown: false,
    bookingDataComplete: false,
    recommendedStatus: "NEEDS_COMMERCIAL_DATA",
    confidence: "medium",
    notes: "SEG SKU known. Legacy display $93 — selling price needs decision.",
  },
  {
    productId: "carlisle-bay-beach-and-snorkel",
    slug: "carlisle-bay-beach-and-snorkel",
    name: "Carlisle Bay Beach and Snorkel",
    publicUrl: "/carlisle-bay-beach-and-snorkel/",
    displayPrice: "$129",
    salePrice: null,
    sellingPriceStatus: "LEGACY_DISPLAY_PRICE",
    candidateAdultUsd: 129,
    adultPriceKnown: false,
    childPriceKnown: false,
    infantPriceKnown: false,
    ageBandsKnown: false,
    duration: "6 Hours",
    internalSegReference:
      "https://www.shoreexcursionsgroup.com/tour/barbados-beach-day-and-turtle-swim/cabrturtle",
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: false,
    publicBookingStatus: "EDITORIAL_ONLY",
    maxGuestsKnown: false,
    minGuestsKnown: false,
    cancellationKnown: false,
    bookingDataComplete: false,
    recommendedStatus: "NEEDS_COMMERCIAL_DATA",
    confidence: "low",
    notes:
      "Shares SEG SKU URL with swim-with-turtles-tour — Graham must confirm which Barbados product maps to which SEG booking before enablement. Fulfilment route exists but identity ambiguous → not yet practical.",
  },
  {
    productId: "swim-with-turtles-tour",
    slug: "swim-with-turtles-tour",
    name: "Barbados Beach Day & Turtle Swim",
    publicUrl: "/swim-with-turtles-tour/",
    displayPrice: "Adults (13+) $139",
    salePrice: null,
    sellingPriceStatus: "VERIFIED_SELLING_PRICE",
    candidateAdultUsd: 139,
    adultPriceKnown: true,
    childPriceKnown: true,
    infantPriceKnown: false,
    ageBandsKnown: true,
    duration: "6 hours",
    internalSegReference:
      "https://www.shoreexcursionsgroup.com/tour/beach-turtle-day-barbados/cabrgtbchtrt",
    segFulfilmentRouteReady: true,
    manualFulfilmentPractical: true,
    publicBookingStatus: "BOOKING_ENABLED",
    maxGuestsKnown: true,
    minGuestsKnown: true,
    cancellationKnown: true,
    bookingDataComplete: true,
    recommendedStatus: "READY_FOR_TEST",
    confidence: "high",
    notes:
      "Canonical product for the old Carlisle Bay Beach and Snorkel page, which now redirects here. Adult retail is $139 from 9 December 2026. Children 3–12 stay $76 from the printed child rate. Infants are not booked online.",
  },
  {
    productId: "mount-gay-rum-distillery-tour",
    slug: "mount-gay-rum-distillery-tour",
    name: "Mount Gay Rum Distillery Tour",
    publicUrl: "/mount-gay-rum-distillery-tour/",
    displayPrice: "From $82",
    salePrice: null,
    sellingPriceStatus: "UNKNOWN",
    candidateAdultUsd: null,
    adultPriceKnown: false,
    childPriceKnown: false,
    infantPriceKnown: false,
    ageBandsKnown: false,
    duration: "1–4 Hours (varies by package)",
    internalSegReference: "https://www.shoreexcursionsgroup.com/port/barbados-shore-excursions",
    segFulfilmentRouteReady: false,
    manualFulfilmentPractical: false,
    publicBookingStatus: "EDITORIAL_ONLY",
    maxGuestsKnown: false,
    minGuestsKnown: false,
    cancellationKnown: false,
    bookingDataComplete: false,
    recommendedStatus: "EDITORIAL_ONLY",
    confidence: "low",
    notes:
      "Only port-hub SEG URL in repo — no product SKU. Package pricing incomplete. Need specific SEG product URL before fulfilment-ready.",
  },
] as const;

export function getCommercialProduct(slug: string): CommercialProduct | undefined {
  return COMMERCIAL_PRODUCTS.find((p) => p.slug === slug || p.productId === slug);
}

/** Public CTA for a tour — never returns a SEG URL. */
export function publicTourCta(slug: string): { label: string; href: string; external: boolean } {
  const c = getCommercialProduct(slug);
  if (!c) {
    return { label: "Plan your Barbados day", href: "/best-barbados-shore-excursions/", external: false };
  }
  if (c.publicBookingStatus === "BOOKING_ENABLED") {
    return { label: "Book now", href: `/book/${c.slug}/`, external: false };
  }
  if (c.publicBookingStatus === "PRODUCTION_READY_LOCKED" || c.publicBookingStatus === "BOOKING_PREVIEW") {
    return { label: "Request this excursion", href: `/book/${c.slug}/`, external: false };
  }
  return { label: "View this excursion", href: `/${c.slug}/`, external: false };
}
