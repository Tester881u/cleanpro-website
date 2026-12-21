# Klarraum Gebäudereinigung

A German-language commercial cleaning website for explaining services and receiving enquiries from businesses in Berlin.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/klarraum-cleaning run dev` — run the public website
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Website auth: Clerk publishable/secret keys, `SESSION_SECRET`, and `ADMIN_EMAIL`
- Optional enquiry email: `RESEND_API_KEY`, verified `EMAIL_FROM`, optional `INQUIRY_NOTIFICATION_EMAIL`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/klarraum-cleaning/` — React/Vite customer website, admin view, public images, and configuration notes
- `artifacts/klarraum-cleaning/src/config/site.ts` — business details, service descriptions, FAQs, portfolio, and trust copy
- `artifacts/klarraum-cleaning/src/config/pricing.ts` — editable estimate assumptions and additional service rates
- `artifacts/api-server/src/routes/inquiries.ts` — public enquiry submission and authenticated admin listing
- `artifacts/api-server/src/lib/email.ts` — optional enquiry notification email delivery
- `lib/db/src/schema/inquiries.ts` — PostgreSQL enquiry schema
- `lib/api-spec/openapi.yaml` — source API contract for generated client hooks and validation

## Architecture decisions

- Enquiries are saved to PostgreSQL before optional email notification is attempted; email failure does not discard a lead.
- The admin API checks the authenticated Clerk email against the server-side `ADMIN_EMAIL` value.
- Company data and price assumptions stay editable in website config files rather than being hardcoded in page components.
- Reviews, contact details, service areas, portfolio imagery, and legal copy include placeholders that must be verified before publication.

## Product

- Public landing page with service detail pages, portfolio filters/lightbox, before-and-after examples, FAQ, and responsive navigation.
- Estimate calculator and enquiry form; submitted enquiries appear in a Clerk-protected admin view.
- Cookie preference prompt and editable imprint/privacy placeholders.

## User preferences

- The initial service-city value is Berlin and remains editable.

## Gotchas

- Email notifications stay inactive until a Resend API key and verified sender are configured in Replit Secrets.
- Replace the reserved `.example` domain in `public/sitemap.xml` and `public/robots.txt` before publishing.
- Verify legal text, company claims, prices, contact details, and illustrative image labels before publication.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
