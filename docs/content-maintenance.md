# Content maintenance

## Update product content

1. Inspect the product's current implementation or official documentation. Record the source, check date, finding, and unresolved limits in `docs/product-verification.md`. Do not promote a BRD item or planned feature into an implemented-feature claim.
2. Edit that product's entry in `src/content/products/`. Keep both `content.en` and `content.id` complete, including metadata, FAQ, alt text, and captions. Translate naturally while preserving meaning; list lengths are checked to catch accidentally omitted items.
3. Keep `publicationStatus` separate from `productStatus`. The `products` export is the public catalog and must contain only published entries. Do not label a product unavailable or under maintenance merely because a research tool could not open its URL.
4. Preserve the approved original HTTPS application address. The validator deliberately rejects lookalike subdomains, HTTP URLs, and unapproved replacements. If the owner authorizes a real product-address change or a new product, update `officialApplicationUrls` in `src/lib/schemas/content-validation.ts` in the same reviewed change. The new product must also be reflected in the contact topic schema and navigation as needed.
5. Run `pnpm content:check`, unit tests, formatting, lint, type checks, and the build. Review both languages and the relevant page on mobile/desktop before deploying a new image. Content is a build snapshot; editing a source file on the VPS does not update an existing image.

Do not invent statistics, testimonials, customers, certifications, company history, contact details, pricing, accuracy, or availability. Where a supported feature has meaningful limitations, explain them with the product. PDF417 describes a barcode format, not a PDF file; successful decoding is not identity or authenticity verification.

## Replace screenshots or logos

Use official local assets under `public/products/<slug>/`. Update `docs/assets-audit.md` with the source and inspection. Review every image for personal documents, real financial information, credentials, private workspace content, and production identifiers before publication.

Screenshot metadata must use local paths beginning with a single `/`, real dimensions, and nonempty English/Indonesian alt text and captions. The content checker rejects missing files, traversal segments, encoded paths, query strings, external paths, and symlinks escaping `public/`. Include the synthetic/test-data context in captions where appropriate. Keep those captions consistent with the underlying image; counters inside a screenshot do not become company statistics.

Prefer optimized WebP for screenshots and existing vectors for logos. Preserve space with dimensions and use `next/image` responsive sizes. Do not add mock dashboards that pretend to be actual captures. A labeled conceptual flow is appropriate when no safe screenshot exists. Do not replace the supplied local fonts without reviewing their license and updating the font audit.

## Manage Android metadata and files

The current download buttons use the owner-approved external page `https://getdanakeluarga.bulmar.tech/`, configured in `src/content/releases/distribution.ts`. Manage its public releases on that separate site. The local APK metadata and Nginx instructions below are retained for future direct hosting; editing that metadata does not change the current external download buttons.

`src/content/releases/index.ts` contains release metadata and the release schema. It does not contain an APK. A draft entry can record a locally checked artifact without offering a public download. The current Dana Keluarga record stays draft with `downloadUrl: null` because persistent public distribution has not been provisioned.

Before publishing a release:

1. Follow the signing/provenance, staging, checksum, upload, HTTP, and installation checks in [operations.md](operations.md). Do not use a debug APK or overwrite a published immutable path.
2. Set the actual version/versionCode, date, byte size, Android requirement, package ID, SHA-256, signer fingerprint, and translated release notes. Keep `artifactVerified` truthful. Public release paths must match `/releases/<product-id>/<version>/<product-id>-<version>.apk` exactly.
3. Point the release to a file already verified through the production HTTPS distribution path; then set `downloadUrl` and `publicationStatus: 'published'` in the same source change. The UI only obtains downloads through `getPublishedRelease`.
4. Run optional file verification against a staged or persistent directory with this structure:

   ```text
   <artifact-root>/dana-keluarga/<version>/dana-keluarga-<version>.apk
   ```

   ```sh
   RELEASE_ARTIFACT_ROOT=/absolute/staging-or-release-directory pnpm content:check
   ```

   This reads the actual files and compares byte size and SHA-256 with metadata. Keep binaries outside the repository. The ordinary offline check validates structure and release relationships without requiring the VPS or binaries; it explicitly reports that file checks were skipped when no artifact root is supplied. Neither check substitutes for signer verification, public HTTP availability, or device installation.

5. Build and redeploy the image, then inspect both localized download pages and verify their APK links. Do not display a download button while the release is draft, its path is absent, or its artifact has not been verified.

`content:check` fails on duplicate product or release identities, missing required products, incomplete locales, unsafe/missing assets, unknown release product IDs, invalid URLs, duplicate product versions, incompatible release metadata, unverified public downloads, or mismatched actual-file evidence when provided.

## Contact and policy updates

Use only approved official addresses. Public contact email is a separate runtime setting, never inferred from the SMTP username or recipient. A configured SMTP transport and `CONTACT_ENABLED=true` enable the dynamic form; changing those values requires an app recreation. Test provider acceptance and failure behavior before activating it publicly.

Keep privacy and terms aligned with actual website behavior: product presentation, external application links, technical server requests, and optional contact delivery. There is no license-document upload, account system, database storage, or analytics collector in this website. Adding any new processing requires updating the relevant copy and operational documentation as part of that implementation. Do not copy promises from an unrelated generic policy.
