/**
 * Barbados destination booking core.
 * Product catalogue: shared/destinations/barbados-products.ts
 * Public editorial tours: src/data/tours.ts
 * Internal supply mapping: src/data/commercial.ts (site) + product.supplierReferenceNotes
 */
import type { DestinationBookingCore } from "../world-booking/types";

export const barbadosBookingCore = {
  id: "barbados",
  siteName: "Barbados Shore Excursion",
  siteHostname: "barbadosshoreexcursion.com",
  siteUrl: "https://barbadosshoreexcursion.com",
  bookingEmail: "hello@barbadosshoreexcursion.com",
  originatingSite: "barbadosshoreexcursion.com",
  originatingPort: "Bridgetown, Barbados",
  bookingRefPrefix: "W2BSE",
  sessionKeyPrefix: "w2-bb-booking",
  sessionKeyVersion: 1,
  currencyCode: "USD",
  bookableWindow: {
    start: "2026-09-01",
    end: "2028-12-31",
  },
  /** No imported Barbados schedule JSON yet — cruise date/ship are customer-entered. */
  schedulePortSlug: "barbados",
  customShipSlug: "not-listed",
  contactPath: "/contact",
  termsPath: "/terms",
  privacyPath: "/privacy",
} as const satisfies DestinationBookingCore;
