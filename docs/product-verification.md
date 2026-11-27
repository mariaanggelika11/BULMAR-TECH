# Product evidence register

Checked **27 November 2026 (Asia/Jakarta)**. This document is internal editorial evidence, not website copy. No application databases, private environments, user accounts, production transactions, or message-delivery systems were accessed.

## Three independent states

- **Product status** describes the application and is published only when a source establishes it.
- **Content publication status** describes this website’s reviewed bilingual snapshot. Six product introductions are `published`; that does not assert general production availability.
- **URL check result** describes the check made here. A tool failure is not a maintenance or outage diagnosis.

## Public URL check

The web access tool could not open any of the six public application URLs. A local `curl` check for `connect.bulmar.tech` failed DNS resolution in this execution environment. These are access limits, not evidence that the applications are unavailable. All application links remain exactly as supplied by the owner. No product has been marked “maintenance” on that basis.

| Product             | Owner-provided application address     | Check result                                        |
| ------------------- | -------------------------------------- | --------------------------------------------------- |
| Mirth Connect       | https://connect.bulmar.tech/           | Not independently opened through available web tool |
| Plan Your Wedding   | https://planyourwedding.bulmar.tech/   | Not independently opened through available web tool |
| Scan Driver License | https://scandriverlicense.bulmar.tech/ | Not independently opened through available web tool |
| AutoID              | https://autoid.bulmar.tech/            | Not independently opened through available web tool |
| Dana Keluarga       | https://danakeluarga.bulmar.tech/      | Not independently opened through available web tool |
| Sainora             | https://sainora.bulmar.tech/           | Not independently opened through available web tool |

## Local source inventory

Paths below are relative to `/Users/maria/Documents/Project Indo/`. They are read-only evidence sources; this website does not import application runtime code or credentials.

### Mirth Connect

**Sources:** `MIRTH CONNECT/README.md`, `MIRTH CONNECT/docs/MIRTH_LITE_UI.md`, selected `MIRTH CONNECT/docs/screenshots/` files. README explicitly identifies “Mini Mirth Connect” as an independent integration implementation; published product name remains the owner-provided Mirth Connect.

**Verified source capabilities:** HTTP source and destination; JSON, XML, text, HL7 v2/MLLP; channel wizard; filters and field mapping; format-aware validation; transformations; separate connection probes; message monitoring; draft/published revisions; import/export of this application’s XML format.

**Verified boundaries:** native NextGen/Mirth exports rejected; XSD not implemented; transformation previews do not make network requests; hospital/runtime acceptance still required; production readiness is not asserted by source documentation. Product state is `development`.

**Ready to publish:** scope, target operators, channel workflow, specific supported formats, import limitation, third-party non-affiliation clarification. No claim of NextGen ownership or official affiliation.

**Remaining:** deployed connector configuration, deployment acceptance, hospital UAT, and an authorized public documentation destination. Local engineering documents are not linked as live end-user guides.

### Plan Your Wedding

**Sources:** `PLAN_YOUR_WEDDING_FE/docs/functional-audit.md` (3 October 2026); `src/features/marketplace`, `src/features/orders`, `src/features/budget`, and role navigation.

**Verified source capabilities:** marketplace search and category/location/price/capacity filtering; public vendor stores; date availability; orders; payment evidence and review history; role-based order actions; budget summary; order conversations; notifications; wedding tasks and eligible reviews.

**Verified boundaries:** payment proof review is manual, not an automatic bank settlement; migration/server runtime readiness is not established by frontend fixtures. Customer, vendor, and administrator roles are evidenced; a separate organizer role is not advertised. Product operational status is left unspecified rather than inferred.

**Ready to publish:** service discovery, booking/date flow, budget distinctions, payment evidence review, customer/vendor contexts.

**Remaining:** public-runtime verification, production booking/payment test with authorized accounts, approved application screenshots using synthetic data, confirmation of a distinct organizer role if desired.

### Scan Driver License

**Sources:** `AI DL/README.md`; `AI DL/frontend/components/ocr-workspace.tsx`; `frontend/lib/backend.ts`; `backend/app/preprocessing/images.py`; `backend/app/core/config.py`; selected synthetic demo screenshots under `docs/ui-ux/`.

**Verified source capabilities:** US driver-license front OCR; JPEG/PNG/WebP input up to 10 MiB; camera capture; explicit Analyze action; crop/rotation; extracted details with review/edit; JSON export; detected image-region review. The app UI uses the separate name Clearline; this is explained without renaming the owner’s catalog entry.

**Verified boundaries:** foundation development; state registry coverage is not validated layout coverage; scores uncalibrated; no universal accuracy claim; no identity/authenticity/DMV verification; no PDF/HEIC input; no back-side barcode reader in this flow. Product state is `development`.

**Ready to publish:** front-side input/output workflow, review requirement, precise image formats, JSON export, distinction from AutoID.

**Remaining:** licensed-document evaluation, permitted real-world layout coverage, runtime deployment acceptance, model/component commercial-license review by product owner. Numerical regression results are intentionally omitted from public copy because synthetic tests do not establish field accuracy.

### AutoID

**Sources:** `auto id verif/README.md`; `frontend/src/components/BarcodeScanner.tsx`; `PhotoUpload.tsx`; `FaceScanner.tsx`; `frontend/src/pages/Home.tsx`; `backend/src/services/barcode.service.ts`.

**Verified source capabilities:** live camera PDF417 scan; back-side image upload (`image/*`); optional raw AAMVA/PDF417 test text; structured names, license number, dates, gender, address/country; raw barcode view; front-card portrait crop and comparison against a configured server reference dataset. No selfie requested.

**Verified boundaries:** PDF417 is a barcode format, not PDF file ingestion. No PDF document input appears in the implemented flow. Dataset portrait matching is not liveness or authenticity verification. The locally documented Android artifact is debug/testing; no release Android download is advertised. Product operational status is left unspecified.

**Ready to publish:** barcode mechanics, structured review, clear PDF417/PDF distinction, optional full card-portrait workflow with its limitations.

**Remaining:** authorized reference-dataset policy, consent/retention review by application owner, public-runtime check, signed release Android artifact if distribution is desired. The private face dataset was not opened or copied.

### Dana Keluarga

**Sources:** `DANA_KELUARGA/README.md`; `DANA_KELUARGA/docs/FAMILY_CASH.md`; `docs/PAYMENTS.md`; frontend family cash/member/loan modules; `APP DOWNLOAD/GET-DANA-KELUARGA/lib/content/bundled-release.json`; `docs/RELEASE-1.0.1.md`; actual release artifact hash.

**Verified source capabilities:** family cash; contribution reporting/review; role-based family membership; fund requests and approval roles; ledger; manual bank-transfer reporting and manager confirmation; inbox notifications; web and Capacitor Android wrapper.

**Verified boundaries:** record management, not bank/wallet/credit-provider operation; manual transfers do not settle automatically; configured email delivery is conditional. Product operational status is left unspecified.

**Android artifact independently checked:** SHA-256 of the actual 3,299,870-byte file matches `3505b6377e3e8e639bf1622f0171b74ce26a5fb80bb6ee9281d96a6a22615004`. Version 1.0.1, version code 2, minimum Android 7.0 / SDK24, package `com.bulmartech.danakeluarga`. Release report states signature v2 valid, non-debuggable, and signer fingerprint `86259bebb0301dc8029b81a4d58c8edbab54923478143424fe6a764344bfa77b`. The other project's README contains a stale version-code `1`; the release report plus bundled metadata agree on `2` and take precedence.

**Source artifact:** `APP DOWNLOAD/GET-DANA-KELUARGA/artifacts/releases/dana-keluarga-1.0.1-release-3505b637.apk`. Its sibling project's `/api/download/...` URL is application-relative and is not a verified production URL for Bulmar Tech. This artifact is not copied into the website repository, Docker image, or public assets.

**Distribution decision:** release metadata is retained as `draft`, artifact verified, `downloadUrl:null`. Upload to the persistent VPS directory and verify the actual immutable public file before setting `/releases/dana-keluarga/1.0.1/dana-keluarga-1.0.1.apk` and publishing metadata. Until then the UI provides web access and honest download availability. Physical Android installation is not claimed as tested.

**Ready to publish:** specific cash/approval/manual-payment workflow, web access, conditional Android distribution.

**Remaining:** persistent VPS APK provision and HTTP checksum verification, physical device installation, approved Android screenshots, verified official public support channel.

### Sainora

**Sources:** `SAINORA/sainora/README.md`; `docs/requirements.md`; `docs/end-to-end/gap-analysis.md`; local synthetic UI screenshots in `docs/`. README explicitly says development and incomplete business requirements.

**Verified source capabilities:** projects/branches and role-based access; document revisions/PDF records; parallel technical review and final PM decisions; separate publication; draft contracts/addenda; budget revisions; invoices and recorded payments; schedules/progress and development reporting.

**Verified boundaries:** BRD not fully implemented; certified signatures and external accounting not provided; development journals not official financial reports; live operational acceptance pending. Product state is `development`. Planned BRD features are not advertised as generally available.

**Ready to publish:** implemented development workflow with visible development status, review-versus-publication distinction, sample-only captions.

**Remaining:** selected pilot scope, migrations and runtime acceptance, production operations/security/UAT, official accounting/signature policy.

## Screenshots and branding

See `docs/assets-audit.md` for the asset-by-asset visual inspection and original paths. Only synthetic/test screenshots or empty application input/login screens were selected. Screenshot dimensions and translated alt text/captions live in the product content. The files are authentic source-project UI captures, not representations of current production uptime or completeness. No document identity dataset was copied.

## Company and contacts

The user-supplied brand and six-product scope are the basis of company content. There is no invented founding date, client list, headcount, accuracy figure, certification, testimonial, address, social account, or official contact address. Application subdomains are product links, not inferred support contacts. No public email or WhatsApp address was confirmed from the supplied brief. Contact configuration must remain disabled until an authorized channel is supplied.

## Refresh procedure

Recheck the relevant source before adding a capability or changing product state. Recheck the actual release file before publishing Android metadata. Keep operational state separate from editorial publication and URL checks. Edit both languages together, validate content, review images for sensitive data, then rebuild and deploy the website snapshot.

## Owner-approved contact and external distribution update

The owner supplied WhatsApp **083191087290** (click-to-chat `https://wa.me/6283191087290`) and the official Dana Keluarga download page **https://getdanakeluarga.bulmar.tech/**. These links are authorized for publication and now appear in both languages. Opening WhatsApp does not send a message automatically. The external download page is used directly; the local APK record remains draft. The web research tool could not open the new distribution URL, which does not establish an outage. No direct APK path, release availability, or remote file metadata was inferred from the URL.
