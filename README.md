# ACME Web App

Customer-facing checkout built with React 17 and Vite. Talks to `acme-payments-api` through the
`/api` gateway.

## Pages

- `/` — product catalogue
- `/cart` — cart summary
- `/checkout` — payment form (tokenises via hosted fields, never touches raw PAN)
- `/orders/:id` — order status

## Development

```bash
npm ci
npm run dev      # http://localhost:5173
npm test
npm run build    # outputs dist/
```

## Environment

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Gateway base URL (default `/api`) |
| `VITE_SENTRY_DSN` | Optional client error reporting DSN |

## CI

`.github/workflows/ci.yml` runs install, unit tests and production build on every push and PR.

## Security

See [SECURITY.md](SECURITY.md). Content-Security-Policy is set at the edge; inline scripts are disallowed.
