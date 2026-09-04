# Barbados Phase 6C — Harrison TEST readiness notes (LOCAL ONLY)

## Email routing (verified 2026-09-04)

Cloudflare Email Routing for `barbadosshoreexcursion.com`:
- enabled, status `ready`
- Rule: `hello@barbadosshoreexcursion.com` → forward → `info@wowatour.com` (enabled)

## Host

apex 200 · www 200 · permanent www→apex redirect NOT applied (production change)

## Stripe TEST requirements (do not paste secrets into chat)

Worker secrets / vars:
- `STRIPE_SECRET_KEY` = Stripe **test** secret (`sk_test_…`)
- `STRIPE_WEBHOOK_SECRET` = webhook signing secret (`whsec_…`) for the TEST endpoint
- `PAYMENTS_MODE=test`
- `BOOKINGS_ENABLED=true` (test Worker only — keep live code flag false)
- `LIVE_PAYMENTS_CODE_ENABLED` remains **false** in code
- `EMAIL_FROM=bookings@notifications.wowatour.com`
- `EMAIL_FROM_NAME=Barbados Shore Excursion`
- `SITE_BASE_URL` / `CORS_ALLOWED_ORIGINS` for local or test host

Webhook URL (after Worker is reachable):
- `https://<barbados-bookings-test-host>/api/stripe/webhook`
- Stripe Dashboard → Developers → Webhooks → Add endpoint → events:
  `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
  `checkout.session.async_payment_failed`, `payment_intent.payment_failed`, `charge.refunded`

D1:
- Local: `wrangler d1` / `wrangler dev` with migrations under `workers/bookings/migrations`
- Cloud **test** D1 named e.g. `barbados-bookings-test` — create only when Graham authorises; replace placeholder database_id in wrangler.jsonc
- Do **not** create production D1 yet

## Harrison commercial

SEG gross / Barbados proposed: Adult $142 · Child $122 · Infant $0 (ages **0–2 inclusive**)  
SEG net: **UNKNOWN**  
Barbados exact margin: **UNKNOWN** (do not estimate from SEG markup anecdotes)  
Max guests: 10  
Adult/Child age boundary: **UNKNOWN** (LIVE blocker)  
Cancellation free window: 7 days before departure (proposed copy needs approval for LIVE)

## Future back office (not built)

Product/fulfilment stays destination-config driven so a later central Wow A Tour
back office can hold supplier, net cost, margin, fulfilment route, and
fulfilmentMode MANUAL | AI_ASSISTED | AUTOMATED without changing public URLs/checkout.
