# Barbados Phase 6B — ops notes (LOCAL ONLY)

## Graham commercial clarification (supersedes “SEG commercially unverified”)

Graham has an established SEG affiliate / white-label account and has placed
customer bookings through that route for years. For Barbados **initial**
manual fulfilment:

CUSTOMER → pays Barbados Shore Excursion → Barbados booking recorded →
Graham manually places corresponding SEG booking via affiliate route →
SEG/supplier confirmation → customer CONFIRMED.

SEG remains **INTERNAL** fulfilment only. Public journey never exits to SEG checkout.

## Public journey (invariant)

Barbados content/product → Barbados `/book/{slug}` → Stripe Hosted Checkout →
Barbados booking received (payment ≠ confirmed).

## Email routing

Preferred public: hello@barbadosshoreexcursion.com → info@wowatour.com  
Status: routing-unconfigured / not published this phase.

## Host

Preferred canonical: https://barbadosshoreexcursion.com  
Proposed: permanent www → apex 301/308. Not applied this phase.
