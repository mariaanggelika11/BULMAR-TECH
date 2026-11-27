import { createHash } from 'node:crypto';
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { products } from '../src/content/products';
import { releases } from '../src/content/releases';
import {
  validateContent,
  type ArtifactEvidence,
} from '../src/lib/schemas/content-validation';

const publicRoot = realpathSync(resolve('public'));

function remainsInside(root: string, target: string): boolean {
  const local = relative(root, target);
  return local !== '..' && !local.startsWith(`..${sep}`) && !isAbsolute(local);
}

function assetExists(localPath: string): boolean {
  const file = resolve(publicRoot, `.${localPath}`);
  if (!remainsInside(publicRoot, file) || !existsSync(file)) return false;
  const real = realpathSync(file);
  return remainsInside(publicRoot, real) && statSync(real).isFile();
}

const artifactEvidence: Record<string, ArtifactEvidence> = {};
const artifactRoot = process.env.RELEASE_ARTIFACT_ROOT;
if (artifactRoot) {
  const root = realpathSync(resolve(artifactRoot));
  for (const release of releases) {
    const file = resolve(
      root,
      release.productId,
      release.version,
      `${release.productId}-${release.version}.apk`,
    );
    if (!remainsInside(root, file) || !existsSync(file)) {
      throw new Error(
        `Missing release artifact for ${release.id} in the configured artifact root`,
      );
    }
    const real = realpathSync(file);
    if (!remainsInside(root, real) || !statSync(real).isFile()) {
      throw new Error(`Unsafe release artifact path for ${release.id}`);
    }
    const bytes = readFileSync(real);
    artifactEvidence[release.id] = {
      sizeBytes: bytes.byteLength,
      sha256: createHash('sha256').update(bytes).digest('hex'),
    };
  }
}

const result = validateContent(
  { products, releases },
  { assetExists, artifactEvidence },
);
if (result.errors.length) {
  console.error(
    'Content validation failed:\n' +
      result.errors.map((error) => `- ${error}`).join('\n'),
  );
  process.exitCode = 1;
} else {
  console.log(
    `Content valid: ${result.productCount} bilingual products; ${result.releaseCount} release record(s).`,
  );
  console.log(
    artifactRoot
      ? 'APK sizes and SHA-256 values were checked against the supplied files.'
      : 'APK file verification skipped: no RELEASE_ARTIFACT_ROOT supplied. Draft downloads stay unavailable.',
  );
}
