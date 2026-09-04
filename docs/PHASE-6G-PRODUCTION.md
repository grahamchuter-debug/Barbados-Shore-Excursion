# Phase 6G — Production readiness (record)

## Production D1
- Name: barbados-bookings-prod
- ID: 718e3097-4196-4106-93da-5ca6bbb9c166
- Region: WEUR
- Binding: DB
- Migrations: 0001_init, 0002_email_outbox, 0003_operator_actions
- Clean start: yes (0 bookings)

## Production Worker
- Name: barbados-bookings-prod
- URL: https://barbados-bookings-prod.dark-violet-8d91.workers.dev
- Webhook: https://barbados-bookings-prod.dark-violet-8d91.workers.dev/api/stripe/webhook
- PAYMENTS_MODE=live
- BOOKINGS_ENABLED=false
- EMAIL_SENDING_ENABLED=false
- LIVE_PAYMENTS_CODE_ENABLED=false (code)
- No TEST_ONLY_EMAIL_OVERRIDE
- Live Stripe secrets: NOT configured yet (Graham action)

## www → apex
- Worker: barbados-www-redirect
- Route: www.barbadosshoreexcursion.com/*
- 301 preserving path + query

## Harrison public
- Status: PRODUCTION_READY_LOCKED
- Ages: Adult 12+ · Child 3–11 · Infant 0–2
- Prices: $142 / $122 / Free
- Checkout button disabled on public site

## Secrets Graham still needs (terminal only — never paste into chat)
```bash
cd workers/bookings
npx wrangler secret put STRIPE_SECRET_KEY --config wrangler.prod.jsonc
# paste sk_live_… only

npx wrangler secret put STRIPE_WEBHOOK_SECRET --config wrangler.prod.jsonc
# paste whsec_… from Stripe LIVE webhook endpoint

npx wrangler secret put RESEND_API_KEY --config wrangler.prod.jsonc
# paste Resend key for production sends (Phase 6H+)
```

Stripe Dashboard → LIVE mode → Webhooks → endpoint:
`https://barbados-bookings-prod.dark-violet-8d91.workers.dev/api/stripe/webhook`
Events: checkout.session.completed, checkout.session.async_payment_succeeded,
checkout.session.async_payment_failed, payment_intent.payment_failed, charge.refunded
