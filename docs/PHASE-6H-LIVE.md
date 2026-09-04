# Phase 6H — Controlled live unlock (Stage A)

## Unlocked
- LIVE_PAYMENTS_CODE_ENABLED=true
- BOOKINGS_ENABLED=true
- LIVE_PAYMENTS_UNLOCK=BARBADOS_LIVE_UNLOCK
- EMAIL_SENDING_ENABLED=true
- Harrison publicBookingStatus=BOOKING_ENABLED
- Other 9=EDITORIAL_ONLY

## Production
- Worker: https://barbados-bookings-prod.dark-violet-8d91.workers.dev
- Webhook: …/api/stripe/webhook
- D1 baseline before Graham booking: bookings=0, events=0, outbox=0

## Public booking URL
https://barbadosshoreexcursion.com/book/harrisons-cave-tour/

## STOP
Await Graham controlled live booking (prefer 1 adult = USD $142).
Do not automate Stage B until Graham reports payment complete.
