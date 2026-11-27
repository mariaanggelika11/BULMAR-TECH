# Architecture

## Scope and chosen baseline

The owner required one independent Next.js App Router application for company pages, a six-product catalog, complete English/Indonesian content, downloads, policies, and a contact endpoint. Existing product URLs remain unchanged. There is no database, ORM, CMS, user authentication, integration with product accounts, or operational API proxy.

The requested families resolve to the exact pins in `package.json`: Next.js **16.4.6**, React/React DOM **19.2.9**, Node.js **24.18.1**, pnpm **12.24.0**, TypeScript **5.9.3**, Tailwind **4.3.5**, next-intl **4.16.2**, and Zod **4.6.7**. Package installation uses the frozen pnpm lockfile. Node is recorded in `.nvmrc`, Docker, and CI. Dependency updates should be reviewed together with their lockfile, peer compatibility, runtime requirements, and relevant checks.

The UI uses customized Radix behavior foundations, Lucide icons, CSS transitions, and local fonts. It does not need an animation runtime or global state library. `src/styles/` owns shared semantic design tokens; product accents are explicit mappings. Manrope handles headings/body; IBM Plex Mono is reserved for technical details.

## Routing and rendering

`src/app/[locale]/` owns public routes. The allowed locales are `en` and `id`; both always have a URL prefix. `/` deterministically redirects to `/en`. Browser language detection and locale cookies do not change the visitor's explicit URL. `src/proxy.ts` excludes API, framework assets, and file paths from locale routing. Invalid locale values and product slugs resolve to 404.

next-intl is configured with `defineRouting`, `createNavigation`, its request config, and the Next.js 16.4 `next/root-params` integration. Locale and product combinations are supplied by `generateStaticParams`. Route parameters are asynchronous, as required by this baseline.

Informational pages are Server Components and prioritized for build-time rendering. Product information comes from local TypeScript content; rendering never depends on a request to the six applications. A product outage or restricted research URL therefore does not prevent the website from serving.

Client Components are limited to interactive elements such as the product preview index, mobile navigation, screenshot interactions, and contact form. The layout remains a Server Component. UI copy is localized in message files; product prose, alt text, captions, limitations, and FAQ live alongside the product data.

The **contact page is dynamic** because availability and approved public email are runtime values. `CONTACT_ENABLED=false` is the default. A true flag without complete valid SMTP configuration still leaves the form unavailable. The page never displays the private destination address as a fallback public contact.

## Content boundary

Each product has one data entry with identity, category, original application URL, publication status, optional product status, local assets, and complete copy for both languages. Zod validates the shape. `scripts/check-content.ts` additionally checks identity uniqueness, the owner's approved URLs, local-asset containment/existence, translation completeness, and release relationships.

Product state, content publication state, and URL research results are distinct. Failure to open a URL is recorded as a research limitation; it is not an automatic maintenance label. Internal verification notes stay in `docs/`. Public content uses supported claims and clearly identifies synthetic screenshot data or conceptual diagrams.

Published Android metadata points only to immutable versioned release paths. Actual signed APKs live in a persistent VPS directory mounted read-only into Nginx, outside Git and the image. Draft release data never enables a download. Optional artifact-root validation checks actual bytes and SHA-256 without adding binaries to the project; public availability, signing provenance, and installation remain release-operator checks.

## Contact backend and private configuration

`POST /api/contact` runs in the Node runtime. It accepts a strict JSON schema, limits the body to 16 KiB while reading, validates the exact configured Origin, detects the honeypot, and sends plain text through Nodemailer. Private modules import `server-only`. No SMTP environment value enters client props, a public bundle, an API response, or logs.

The sender and recipient come from server configuration. The validated visitor email is only Reply-To; attachments and visitor-defined destinations are unsupported. The transport requires verified TLS, has connection/greeting/socket timeouts, and does not retry automatically after ambiguous failures. A success response requires acceptance of the configured SMTP recipient; it is not a guarantee of inbox delivery.

Nginx applies the shared-memory rate limit at the sole ingress. The app is not published on a host port. Forwarded headers are overwritten at the proxy and are not used for the application's Origin decision. `/api/health` reports process responsiveness without revealing environment configuration or coupling health to product applications.

## Deployment and change lifecycle

The target is **one Linux VPS → Nginx → Next.js standalone**. Docker uses a multi-stage Debian slim build and non-root app runtime. Compose keeps release files and certificates persistent, mounts them read-only into the proxy, and restricts the app's filesystem writes to explicit temporary/cache mounts.

Build-time inputs include page content, translations, assets, release metadata, font files, and `SITE_URL` for canonical/SEO output. They change through source review, checks, image build, and redeployment. Runtime inputs include SMTP settings, `CONTACT_ENABLED`, and `PUBLIC_CONTACT_EMAIL`; recreate the app container after changing them. Keep runtime `SITE_URL` aligned with the image's build URL for exact-origin validation.

GitHub Actions runs formatting, ESLint, type checks, content integrity, unit tests, a production build, and Playwright with axe. It does not deploy or modify DNS. Production rollout needs the operator's real VPS, certificates, image registry reference, approved mail setup, and public-release files as applicable. Docker/Nginx execution was not verified in the implementation environment because Docker was unavailable. Operational procedures and rollback are in [operations.md](operations.md).
