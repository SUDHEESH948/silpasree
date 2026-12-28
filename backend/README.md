# Silpasree Engineers and Constructions — Backend

All backend database models, connection logic, authentication, rate limiting, email notifications, media upload helpers, and seed utilities live in this folder:

- `lib/mongodb.ts` — Cached Mongoose connection to MongoDB
- `lib/seed.ts` — Idempotent database seeding for all collections
- `lib/auth.ts` — HMAC-signed HTTP-only admin session & role checks
- `lib/rateLimit.ts` — In-memory rate limiting for login & public enquiries
- `lib/mailer.ts` — Nodemailer SMTP notification helper
- `lib/cloudinary.ts` — Cloudinary upload with local `/public/uploads` fallback
- `lib/constants.ts` — Shared category & enquiry status constants
- `models/` — 8 Mongoose schemas (`AdminUser`, `Service`, `Project`, `Testimonial`, `Enquiry`, `WebsiteContent`, `SiteSettings`, `MediaAsset`)
