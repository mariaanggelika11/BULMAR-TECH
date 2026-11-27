# Verification report

Checked on **27 November 2026**, using the final Next.js production standalone build on the local machine. No existing application, production deployment, or DNS record was modified.

## Result

| Check                           | Result                                                                                                                     |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Exact, frozen pnpm installation | Passed; one lockfile, no forced peer overrides                                                                             |
| Prettier                        | Passed                                                                                                                     |
| ESLint                          | Passed                                                                                                                     |
| TypeScript strict checks        | Passed                                                                                                                     |
| Content integrity               | Six bilingual products and one internal draft release validated                                                            |
| UI translation parity           | 154 nonempty keys in each locale                                                                                           |
| Vitest                          | 27 tests passed                                                                                                            |
| Production build                | Passed; 35 static outputs generated, including both locale/product combinations                                            |
| Standalone runtime              | Started and served the final build successfully                                                                            |
| Playwright                      | 42 tests passed using Chromium 159.0.8154.6, revision 1255                                                                 |
| Automated accessibility         | No violations in tested WCAG A/AA and WCAG 2.1 A/AA rules on representative pages, both screen sizes, and opened galleries |
| Production dependency audit     | Zero reported advisories at inspection time                                                                                |

The browser suite covers all six products in both languages, original application addresses, catalogue filters and announced counts, product-index keyboard selection, FAQ keyboard controls, menu focus containment and restoration, locale-preserving navigation, real gallery images and dialogs, unsupported locale/product 404 responses, and disabled contact/download defaults. Both languages were inspected for overflow at **360, 390, 768, 1024, and 1440 px**.

Contact UI checks use an isolated local process with synthetic SMTP configuration and intercept the contact request in the browser. They verify validation, loading/duplicate prevention, accepted SMTP-response UI, invalid requests, unavailable service, rate limits, server/network failures, ambiguous timeouts, preserved input, and no automatic retry. They do not send real email. Backend tests independently mock SMTP acceptance and failures.

## Rendered screenshots

Screenshots show the real rendered website with fully loaded gallery images. Full-resolution PNGs and the HTML Playwright report are generated in ignored `test-results/` and `playwright-report/`; optimized review copies are retained here.

| Page                 | English desktop                           | English mobile                          | Indonesian desktop                           | Indonesian mobile                          |
| -------------------- | ----------------------------------------- | --------------------------------------- | -------------------------------------------- | ------------------------------------------ |
| Home                 | [1440 px](screenshots/home-1440.webp)     | [390 px](screenshots/home-390.webp)     | [1440 px](screenshots/id-home-1440.webp)     | [390 px](screenshots/id-home-390.webp)     |
| Catalogue            | [1440 px](screenshots/products-1440.webp) | [390 px](screenshots/products-390.webp) | [1440 px](screenshots/id-products-1440.webp) | [390 px](screenshots/id-products-390.webp) |
| Mirth Connect detail | [1440 px](screenshots/product-1440.webp)  | [390 px](screenshots/product-390.webp)  | [1440 px](screenshots/id-product-1440.webp)  | [390 px](screenshots/id-product-390.webp)  |

Visual review covered hierarchy, responsive heading sizes, reading width, spacing, alignment, early product access, actual screenshot captions, mobile actions, and loaded gallery images. No material clipping or unintentional horizontal overflow remained. The product-section navigation scrolls within its own container on narrow screens.

## Limits and production inputs

- Public application URLs could not be opened independently through the research environment. Local source and documentation support the published capabilities. This does not establish a live outage or production readiness; see [the evidence register](../product-verification.md).
- The website has no configured official public email or production SMTP credentials. Messaging therefore stays unavailable. Live provider acceptance and inbox delivery were not tested.
- The actual signed Dana Keluarga artifact was checked for byte size and SHA-256. Its public VPS release path and device installation were not tested. The internal release stays draft and no active download is offered.
- Docker is not installed on this machine. Docker image execution, Compose/Nginx startup, TLS certificates, live proxy rate limiting, and VPS rollback remain operator checks on the target host. See [operations](../operations.md).
- GitHub Actions is supplied but has not been run on a connected remote repository.
- These checks are measured functional and visual results. They are not a Lighthouse score, a live-product benchmark, or a complete accessibility certification.

## Review locally

From the project root, `pnpm dev` starts development preview. To review the verified production path, run `pnpm build` followed by `pnpm start`, then open `http://localhost:3000/en` or `/id`. The start helper copies the static assets into the standalone output before launching it; Docker already performs that copy during packaging. Contact and product content work without any external application being reachable.

## Follow-up: contact and download links

The owner subsequently supplied WhatsApp `083191087290` (`https://wa.me/6283191087290`) and the Dana Keluarga distribution page `https://getdanakeluarga.bulmar.tech/`. These replace the initial lack of an approved public contact/distribution destination described above. Both languages now offer WhatsApp in the contact page/footer and the official distribution link on both download pages and the Dana Keluarga detail page. Email delivery remains disabled; the internal APK record remains draft.

Follow-up checks: production build, ESLint, strict TypeScript, formatting, content validation, and the two targeted bilingual contact/download browser journeys passed. This is a focused follow-up, not a claim that the entire original 42-test suite was rerun. The preview remains running at `http://localhost:3000`.
