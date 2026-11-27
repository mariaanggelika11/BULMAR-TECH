# Operations: one Linux VPS

The production topology is **Nginx → Next.js standalone container**. The app has no published host port. Nginx terminates HTTPS and serves persistent APK files separately. There is no database, CMS, application-account integration, or dependency on the six product APIs when rendering a page.

These files prepare the deployment; they do not mean that a VPS, DNS record, certificate, SMTP account, or public APK release has been provisioned. Deployment, DNS ownership, a real certificate, official mail addresses, and final product-content approval remain production prerequisites.

## Reproducible versions

- Node.js `24.18.1` (`node:24.18.1-bookworm-slim` in all Docker stages).
- pnpm `12.24.0`; Docker activates that exact version with Corepack.
- Nginx `1.30.8-alpine`, checked against the [official Docker image listing](https://hub.docker.com/_/nginx/) on 2026-11-27.
- The application dependency pins and frozen installation are defined by `package.json` and `pnpm-lock.yaml`.

Use an immutable application image digest for production. Retain both the previous digest and its matching source commit for rollback. Docker tags pin a version but can be rebuilt upstream; pin base-image digests in a reviewed maintenance change when preparing an audited production release.

## Configuration boundaries

Copy `.env.example` to `.env`, keep it outside version control, and restrict it to the deployment user (`chmod 600 .env`). Never paste secret values into shell command arguments, logs, tickets, CI output, or screenshots.

| Setting                                  | Read when            | Effect                                                                                                           |
| ---------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`                               | Build and runtime    | Static canonical/SEO URLs at build; exact Origin allowlist at runtime. Build and runtime must agree.             |
| `CONTACT_ENABLED`                        | Runtime              | False by default. True still requires a complete, valid SMTP configuration.                                      |
| `SMTP_*`                                 | Runtime, server only | Private mail transport configuration.                                                                            |
| `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Runtime, server only | Official sender and recipient; never visitor-controlled.                                                         |
| `PUBLIC_CONTACT_EMAIL`                   | Runtime              | Optional explicitly approved email to display on the dynamic contact page. No fallback to the private recipient. |
| `APP_IMAGE`                              | Compose deployment   | Exact already-built image reference; prefer a digest.                                                            |
| `RELEASES_DIRECTORY`, `TLS_DIRECTORY`    | Compose deployment   | Persistent host directories mounted read-only into Nginx.                                                        |

Content, translations, screenshots, font assets, metadata, and Android release metadata are build snapshots. Updating them requires a source change, checks, image build, and deployment. Changing SMTP availability or the approved public email requires recreating the app container with the new runtime environment; it does not require rebuilding the image. Contact pages are dynamically rendered to reflect current runtime configuration.

## First deployment

1. Provision a Linux VPS with Docker Engine and Compose. Point the approved `bulmar.tech` DNS records to it. Permit only necessary administrative traffic plus ports 80/443; do not publish port 3000.
2. Obtain a trusted certificate through the operator's ACME/certificate workflow. The sample Nginx configuration expects `/srv/bulmar-tech/tls/fullchain.pem` and `privkey.pem`. Follow the certificate issuer's renewal process. Keep the private key readable only by the required privileged process.
3. Create the persistent `/srv/bulmar-tech/releases` directory outside this checkout. Do not place APKs in `public/`, Git, the Docker image, or an ephemeral container layer.
4. Prepare `.env` with the real base URL. Leave `CONTACT_ENABLED=false` until official SMTP credentials and addresses are ready. No personal-data integration is required.
5. Run the repository checks and build an image tagged with the exact source commit. Example for a local review image:

   ```sh
   docker build --build-arg SITE_URL=https://bulmar.tech -t bulmar-tech-website:local .
   ```

   For production, push to the approved registry, obtain its real digest from the registry, and set `APP_IMAGE` to that digest. Do not use a fabricated digest or reuse a mutable release tag for different code.

6. Verify the configuration and launch:

   ```sh
   docker compose config --quiet
   docker compose up -d app
   docker compose run --rm --no-deps nginx nginx -t
   docker compose up -d
   docker compose ps
   docker compose exec nginx nginx -t
   ```

   Nginx's upstream references `app`, so the application is started before the proxy preflight to provide name resolution. Missing certificates are a deployment prerequisite, not a reason to bypass TLS verification.

7. Check `/api/health` over HTTPS, `/en`, `/id`, the product catalog, all six details, language switching, and the contact state. Confirm that `http://bulmar.tech/en` redirects to HTTPS. Check access to port 3000 from outside the VPS is refused.
8. Validate Nginx after every config edit, and renew/reload certificates through the operator's established process. Certificate symlinks must remain valid inside the mounted directory; copying the resolved fullchain/key into a restricted persistent directory is one supported approach.

If deploying to a different hostname, change the two `server_name` values, fixed HTTPS redirect, and fixed proxied `Host` in `deploy/nginx/nginx.conf` alongside `SITE_URL`; rebuild for changed metadata and obtain the matching certificate. The supplied configuration deliberately does not reflect arbitrary Host headers.

## Contact delivery and request controls

The JSON endpoint is `POST /api/contact`. Its strict schema accepts only `name`, `email`, `product`, `message`, and `website` (honeypot). It accepts no attachments. The website has no document or financial-data upload endpoint.

- The route rejects missing or mismatched Origin headers. The sole exact allowed origin comes from `SITE_URL`; it never trusts a visitor-provided `Host` or forwarding header for this decision. There is no permissive CORS response.
- Both Nginx and the route cap the request body at 16 KiB. The route counts streamed bytes even if `Content-Length` is absent or false; Nginx additionally limits slow requests with body/header timeouts.
- Nginx's shared-memory `contact` zone limits the exact contact endpoint to `2r/m` per source IP, with a burst of 2. It sends JSON `429` and `Retry-After: 30`. This is not an in-process Map and works across application workers behind the one ingress.
- The app has no host-published port. Direct access would bypass the ingress limit and must remain unavailable from the internet. For an additional CDN/load balancer, explicitly configure trusted proxy address ranges in Nginx with `set_real_ip_from` and `real_ip_header` only after verifying that network path. Never trust arbitrary `X-Forwarded-For` values or set a universal trusted range.
- Transport requires verified TLS (implicit TLS when configured, otherwise required STARTTLS), sets connection/greeting/socket timeouts, and disables URL/file content access. Visitor email is validated and used only as Reply-To. Recipient, sender, and subject structure are fixed by server configuration and known product IDs.
- A `202` with `status: accepted` means SMTP accepted the configured recipient. It does not guarantee arrival in an inbox. A timeout/failure is not retried automatically because the original transaction may already have been accepted. Ask an operator to inspect the mail provider rather than repeatedly clicking Send.
- Incomplete configuration gives a `503 unavailable` and hides the active form. Invalid input gives `400`, wrong origin `403`, oversized bodies `413`, unsupported content type `415`, ingress rate limiting `429`, and transport failure `502`. Honeypot submissions do not return a false delivery success.
- The endpoint does not store submissions in a database or log message contents, email addresses, credentials, or provider errors. Nginx's access log contains timestamp, method, path (without query), response status, and response size. Infrastructure error logs may contain connection information; apply a documented retention/access policy for the VPS and email service.

Before enabling delivery, send a controlled test using a real approved test mailbox and verify provider acceptance and inbox/spam behavior. Confirm `From` authorization, SPF/DKIM/DMARC configuration with the mail operator, delivery-failure behavior, disabled state, and ingress `429`. No live SMTP delivery has been claimed by implementation tests.

## Publish an Android release

Release metadata and binaries are deliberately separate. This website has no active Android download until a real official signed release has a verified persistent URL. A local build artifact alone does not establish a public release.

1. Obtain the officially approved signed **release** APK and its source/release provenance. Confirm the app ID, version/versionCode, minimum Android version, and signer with Android SDK tools such as `apksigner verify --verbose --print-certs` and `aapt dump badging`. Confirm signer continuity with the app owner. Never distribute a debug APK.
2. Compute size from the actual file and SHA-256 (`sha256sum` on Linux, `shasum -a 256` on macOS). Record the outputs; never estimate or copy a checksum from a different build.
3. Upload over the operator's authenticated channel into a staging directory outside Git and outside the served release path. Verify the file again on the VPS. Move it into the new immutable location, for example:

   ```text
   /srv/bulmar-tech/releases/dana-keluarga/<real-version>/dana-keluarga-<real-version>.apk
   ```

   Make directories searchable and the file readable by Nginx, with write access restricted to the release operator. The bind mount is read-only. Never replace an old APK with different bytes under the same URL; publish a new version path instead.

4. Confirm HTTPS `GET` and `HEAD` at `/releases/dana-keluarga/<real-version>/dana-keluarga-<real-version>.apk` return the actual file, Android package MIME type, attachment header, expected size, and matching SHA-256. Confirm that directory listing and arbitrary files under `/releases/` stay unavailable. Verify with a device or an isolated test environment that installation succeeds.
5. Update `src/content/releases/` with the actual version, release date, byte size, Android requirement, notes, URL, and checksum. Keep the download unavailable until the data and public file are correct. Run `pnpm content:check`, tests, and the build, then publish a new image.
6. Review the website's English/Indonesian release information and installation instructions. Do not ask users to disable Google Play Protect. A download-button click is not proof that a file was fully downloaded or installed; the site does not publish invented download counts.

Keep APKs and release metadata backups together with their checksum/signature records. Do not remove old binaries while published metadata or shared links still refer to them.

## Monitoring, backups, and rollback

- `/api/health` reports only `{ "status": "ok" }`. It verifies the app process responds; it does not probe the six applications or guarantee SMTP health.
- Watch Compose health state, Nginx 5xx/429 trends, certificate expiry, storage space, and the mail provider's operational dashboard. Avoid copying submitted personal data into monitoring events.
- Retain encrypted, access-controlled backups of persistent releases, TLS/renewal state, environment configuration, source history, and current/previous image references. Back up secrets through the operator's secret-management workflow, never by committing `.env`.
- To roll back application code, restore the previous verified `APP_IMAGE`, run `docker compose up -d app`, check health, then `docker compose restart nginx` if the app container address changed. Check the canonical pages and contact state again. A rollback does not delete persistent APKs or change their immutable URLs.
- Changes to static content require an image rollout. SMTP/runtime environment changes require an app recreation, for example `docker compose up -d --force-recreate app`; check health and reload/restart Nginx so its upstream resolves the replacement container.
- No destructive database migration or user-account rollback exists in this project.

## Verification limits

Unit/browser checks can exercise validation, routing, content integrity, UI state, and accessibility without a production account. A real Docker build, Nginx runtime validation with provisioned certificates, public DNS/HTTPS, SMTP delivery, and Android APK distribution require their respective runtime assets and operator access. Record actual results during deployment; do not treat example commands or unconfigured services as passed production checks.
