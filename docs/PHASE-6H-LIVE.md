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


## Stage B — first live booking
- Reference: W2BSE-J3493XAZ
- Amount: USD $142 (1 adult)
- Session: cs_live_a19il9WEY0yUXDHpmemcrJyrXkEX6pkTEUE8BNS3uciV4MztyFqXskotsk
- PI: pi_3UC4SwBrD4jBSa7E2QnrP7NC
- Event: evt_1UC4T0BrD4jBSa7EwoBbEns1 (checkout.session.completed)
- D1: paid / requested (not confirmed)
- Emails: customer + ops sent once each

## UX FOLLOW-UPS RECORDED (DO NOT IMPLEMENT YET)
A. Full-field date picker click/touch target
B. Schedule-driven cruise ship selector (after Barbados schedule exists; keep manual fallback)
