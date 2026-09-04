# Phase 6D — TEST infrastructure (local notes)

## Created (TEST only)
- D1: `barbados-bookings-test` (`c7ab47c3-c749-4d0f-824f-c1ad9028cbcf`)
- Worker: `barbados-bookings-test`
- URL: https://barbados-bookings-test.dark-violet-8d91.workers.dev
- Webhook: https://barbados-bookings-test.dark-violet-8d91.workers.dev/api/stripe/webhook

## Vars on Worker
- PAYMENTS_MODE=test
- BOOKINGS_ENABLED=true
- EMAIL_SENDING_ENABLED=false
- LIVE_PAYMENTS_CODE_ENABLED=false (code constant)

## Secrets still required (Graham — do not paste into chat)
```bash
cd workers/bookings   # or from repo root with --config
npx wrangler secret put STRIPE_SECRET_KEY --config workers/bookings/wrangler.jsonc
# paste sk_test_… only

npx wrangler secret put STRIPE_WEBHOOK_SECRET --config workers/bookings/wrangler.jsonc
# paste whsec_… only (from Stripe webhook after creating endpoint)
```

## Production
- No `barbados-bookings-prod` D1 created
- No production Worker deployed
- Public Pages site not redeployed
