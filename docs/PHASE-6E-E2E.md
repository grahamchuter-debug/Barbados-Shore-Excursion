# Phase 6E — Harrison E2E TEST (record)

- Method: Worker API checkout + Stripe Hosted Checkout TEST (Playwright 4242)
- Ref: W2BSE-2D8WFJD6
- Session: cs_test_b1ZwFVqYDSBNGpIFdDsMqIvy1cAGFfZ8dcZl9FrfvH3DbaNYOXN75QsQEK
- PI: pi_3UC3Z8BrD4jBSa7E2BreeUho
- Event: evt_1UC3Z9BrD4jBSa7ESKAKVXDC
- Result: payment paid · booking requested · not confirmed
- Outbox: customer_requested + ops_request pending (EMAIL_SENDING_ENABLED=false)
- Duplicate: Stripe event retry → still 1 event row, 2 outbox rows, unchanged updated_at
- Production: untouched
