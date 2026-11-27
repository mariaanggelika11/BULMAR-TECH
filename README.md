# BULMAR-TECH

An independent, bilingual Next.js website for Bulmar Tech and its six existing applications. The public site introduces each product and links to its original address. It does not share product accounts, databases, authentication, or operational data.

## Run locally

Start the built website from the repository root:

```sh
npm run start
```

On macOS, double-click `RUN.command` to run the same command. The launcher installs frozen dependencies and builds the production application only if they are missing. Keep its Terminal window open while using the website; press Ctrl+C to stop it.

For a fresh checkout, install the pinned dependencies and build once:

```sh
git clone --branch development https://github.com/mariaanggelika11/BULMAR-TECH.git
cd BULMAR-TECH
corepack enable
corepack prepare pnpm@12.24.0 --activate
pnpm install --frozen-lockfile
cp .env.example .env.local
npm run build
npm run start
```

Use Node.js **24.18.1** (also recorded in `.nvmrc`). Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/id](http://localhost:3000/id). `/` always resolves to `/en`. Locale selection preserves the current page.

The website works without credentials. Email delivery is disabled by default; the contact page offers the owner-provided WhatsApp number 083191087290. Dana Keluarga download buttons open https://getdanakeluarga.bulmar.tech/. The internal signed-APK record remains draft and does not enable direct APK hosting on this website. The original web application remains linked.

## Exact baseline

| Technology                         | Installed version |
| ---------------------------------- | ----------------- |
| Next.js App Router                 | 16.4.6            |
| React / React DOM                  | 19.2.9 / 19.2.9   |
| Node.js                            | 24.18.1           |
| pnpm                               | 12.24.0           |
| TypeScript                         | 5.9.3             |
| Tailwind CSS / PostCSS integration | 4.3.5 / 4.3.5     |
| next-intl                          | 4.16.2            |
| Zod                                | 4.6.7             |

All direct dependencies are exact pins in `package.json`, with one `pnpm-lock.yaml`. Dependency installation uses the pinned pnpm version; `npm run` invokes the existing scripts without installing packages or generating another lockfile. Do not bypass peer dependency checks or regenerate the lockfile with a different pnpm version. The fonts are local Manrope Variable and IBM Plex Mono; licenses are in `public/fonts/`.

## Checks and production build

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm content:check
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

Browser tests use the built application, cover the six product journeys in both languages, keyboard navigation, locale switching, disabled contact/download states, and invalid routes. They inspect layouts at 360, 390, 768, 1024, and 1440 px and run automated axe accessibility checks. Screenshots and the HTML test report are written to ignored `test-results/` and `playwright-report/`. Automated accessibility checks complement visual and keyboard review; they do not establish complete compliance.

`npm run build` also runs content validation and creates Next.js standalone output. Run `npm run start` after building. Use `npm run dev` when you need automatic source reloads during development. Changing `SITE_URL` requires rebuilding the static metadata and matching the runtime contact origin.

## Source map

| Location                                | Responsibility                                      |
| --------------------------------------- | --------------------------------------------------- |
| `src/app/[locale]/`                     | Localized pages and product routes                  |
| `src/app/api/`                          | Contact delivery and safe health response           |
| `src/content/products/`                 | Validated product content in English and Indonesian |
| `src/content/releases/`                 | Android metadata, separate from actual APK files    |
| `src/messages/`, `src/i18n/`            | UI translations and deterministic locale routing    |
| `src/components/`, `src/styles/`        | Reusable UI and design tokens                       |
| `src/lib/server/`                       | Private environment, body/origin checks, SMTP       |
| `scripts/check-content.ts`              | Offline content and asset validation                |
| `deploy/`, `Dockerfile`, `compose.yaml` | VPS deployment configuration                        |

## Maintenance and deployment

- [Architecture](docs/architecture.md): rendering, route boundaries, dependencies, and decisions.
- [Content maintenance](docs/content-maintenance.md): copy, translations, screenshots, verification, and releases.
- [Product verification](docs/product-verification.md): internal source evidence, known limits, and URL access checks.
- [Asset audit](docs/assets-audit.md): screenshot sources, synthetic-data context, and font licenses.
- [Operations](docs/operations.md): environment, SMTP, Docker, Nginx, rate limits, APK publication, and rollback.
- [Verification report and screenshots](docs/qa/report.md): measured checks, visual review, and remaining production inputs.

Deployment is prepared for one Linux VPS with Nginx and a non-root standalone app container. No production deployment, DNS change, public APK distribution, or SMTP inbox delivery is implied by this repository. Docker was unavailable in the implementation environment, so container and Nginx runtime validation must be completed on a Docker-capable host with real certificates. The GitHub Actions workflow runs repository and browser checks; it does not publish the site.
