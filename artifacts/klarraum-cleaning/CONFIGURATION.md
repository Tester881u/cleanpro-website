# Klarraum configuration

## Company details and estimate settings

Edit the `SITE` and `ESTIMATE` configuration objects near the top of
`src/App.tsx`. They currently contain editable demo details for Berlin,
including sample contact data, example prices, service locations, and legal
page placeholders. Replace these with verified company information before
publishing. Portfolio images and illustrative before/after examples are under
`public/images/`. Replace the reserved domain in `public/sitemap.xml` and
`public/robots.txt` with the final website domain, and set the Google review
link in `BUSINESS.googleReviewsUrl` only when the company has a real profile.

The website intentionally uses no fabricated customer reviews, Google rating,
certifications, company history, or performance statistics.

## Admin enquiry access

The `/admin` enquiry list requires a signed-in Clerk account with a verified
email matching the shared `ADMIN_EMAIL` environment variable. Change that
variable in the Replit environment settings when the administrator changes.
The API checks the identity and verified email on the server; hiding the page
in the browser is not the security boundary.

## Email notifications

New enquiries are always saved to PostgreSQL first. The server sends an email
notification through Resend only when all of these environment variables are
configured:

- `RESEND_API_KEY` — add as a Replit Secret.
- `EMAIL_FROM` — a sender address on a domain verified with Resend.
- `INQUIRY_NOTIFICATION_EMAIL` — optional; defaults to `ADMIN_EMAIL`.

Create a Resend account, verify the sending domain, create an API key, then add
the values through Replit's Secrets and environment settings. Without these
values, the lead form still saves enquiries and the server logs that email
delivery is not configured. A failed email send does not discard the saved
enquiry.
