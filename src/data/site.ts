export const SITE = {
  name: 'Barbados Shore Excursion',
  domain: 'barbadosshoreexcursion.com',
  url: 'https://barbadosshoreexcursion.com',
  tagline: 'Independent Barbados shore excursion guides for cruise passengers at Bridgetown',
  email: 'hello@barbadosshoreexcursion.com',
  /** Verified 2026-09-04 via Cloudflare Email Routing API: hello@ → info@wowatour.com, enabled, status ready. */
  emailStatus: 'routing-verified' as const,
  /** Public commercial entry — on-site, not third-party checkout. */
  bookingHubPath: '/best-barbados-shore-excursions',
  contactPath: '/contact',
  /** Production booking Worker (CORS-restricted to apex/www). */
  bookingsApiUrl: 'https://barbados-bookings-prod.dark-violet-8d91.workers.dev',
} as const;

/** Editorial distance notes — confirm on the day; traffic and meeting points vary. */
export const PORT_INFO = {
  name: 'Bridgetown Cruise Port',
  location: 'Bridgetown, Barbados',
  walkingDistanceCarlisleBay: 'Often around 10–15 minutes on foot from the cruise terminal, depending on pier and pace',
  drivingDistanceCarlisleBay: 'Roughly 1.5 miles (2.4 km) — a short taxi when you prefer not to walk',
  drivingDistanceHarrisonsCave: 'Inland in St Thomas parish (Barbados) — typically a road transfer from Bridgetown rather than a walk',
  drivingDistanceMountGay: 'North of Bridgetown — usually a short taxi or tour transfer',
  drivingDistanceOistins: 'South coast from Bridgetown — plan a taxi or organised transfer; not a walk from the pier',
  allAboardBuffer: 'Build a return buffer before your published all-aboard time and confirm exact timings with your cruise line',
  currency: 'Barbadian dollar (BBD); US dollars are widely accepted (commonly around 2 BBD = 1 USD — confirm rates locally)',
  weather: 'Tropical climate year-round; conditions and sea state can change — check the forecast for your call day',
} as const;
