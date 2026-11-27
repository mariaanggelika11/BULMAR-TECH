import { productSchema, type Product } from '@/content/products/schema';
import { releaseSchema, type Release } from '@/content/releases';

export const officialApplicationUrls: Record<string, string> = {
  'mirth-connect': 'https://connect.bulmar.tech/',
  'plan-your-wedding': 'https://planyourwedding.bulmar.tech/',
  'scan-driver-license': 'https://scandriverlicense.bulmar.tech/',
  autoid: 'https://autoid.bulmar.tech/',
  'dana-keluarga': 'https://danakeluarga.bulmar.tech/',
  sainora: 'https://sainora.bulmar.tech/',
};

export interface ArtifactEvidence {
  sizeBytes: number;
  sha256: string;
}

interface ValidationOptions {
  assetExists: (localPath: string) => boolean;
  /** Actual file evidence, when the separate persistent/staging release directory is available. */
  artifactEvidence?: Record<string, ArtifactEvidence>;
}

export interface ContentValidationResult {
  errors: string[];
  productCount: number;
  releaseCount: number;
}

export function isSafeLocalAsset(localPath: string): boolean {
  return (
    localPath.startsWith('/') &&
    !localPath.startsWith('//') &&
    !/[\\%?#\u0000-\u001f]/.test(localPath) &&
    localPath
      .split('/')
      .slice(1)
      .every((segment) => segment !== '' && segment !== '.' && segment !== '..')
  );
}

/** Offline validation: build output never depends on the six live applications. */
export function validateContent(
  input: { products: unknown[]; releases: unknown[] },
  options: ValidationOptions,
): ContentValidationResult {
  const errors: string[] = [];
  const parsedProducts: Product[] = [];
  const parsedReleases: Release[] = [];

  input.products.forEach((candidate, index) => {
    const result = productSchema.safeParse(candidate);
    if (result.success) parsedProducts.push(result.data);
    else {
      for (const issue of result.error.issues) {
        errors.push(
          `products[${index}].${issue.path.join('.')}: ${issue.message}`,
        );
      }
    }
  });

  input.releases.forEach((candidate, index) => {
    const result = releaseSchema.safeParse(candidate);
    if (result.success) parsedReleases.push(result.data);
    else {
      for (const issue of result.error.issues) {
        errors.push(
          `releases[${index}].${issue.path.join('.')}: ${issue.message}`,
        );
      }
    }
  });

  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const product of parsedProducts) {
    const label = `product:${product.id}`;
    if (ids.has(product.id)) errors.push(`${label}: duplicate product ID`);
    if (slugs.has(product.slug))
      errors.push(`${label}: duplicate product slug ${product.slug}`);
    ids.add(product.id);
    slugs.add(product.slug);
    if (product.publicationStatus !== 'published') {
      errors.push(`${label}: draft product is in the published catalog`);
    }

    const expectedUrl = officialApplicationUrls[product.id];
    if (!expectedUrl || product.applicationUrl !== expectedUrl) {
      errors.push(
        `${label}: application URL must match the approved HTTPS product address`,
      );
    }
    const imagePaths = [
      product.logo,
      ...product.screenshots.map((image) => image.src),
    ].filter((value): value is string => value !== undefined);
    for (const localPath of imagePaths) {
      if (!isSafeLocalAsset(localPath))
        errors.push(`${label}: unsafe local asset ${localPath}`);
      else if (!options.assetExists(localPath))
        errors.push(`${label}: missing local asset ${localPath}`);
    }
    for (const field of ['features', 'steps', 'limitations', 'faqs'] as const) {
      if (
        product.content.en[field].length !== product.content.id[field].length
      ) {
        errors.push(
          `${label}: ${field} translation counts differ between en and id`,
        );
      }
    }
  }

  for (const id of Object.keys(officialApplicationUrls)) {
    if (!ids.has(id)) errors.push(`catalog: missing required product ${id}`);
  }

  const releaseIds = new Set<string>();
  const releaseVersions = new Set<string>();
  const releaseVersionCodes = new Set<string>();
  for (const release of parsedReleases) {
    const label = `release:${release.id}`;
    const versionKey = `${release.productId}:${release.version}`;
    const codeKey = `${release.productId}:${release.versionCode}`;
    if (releaseIds.has(release.id))
      errors.push(`${label}: duplicate release ID`);
    if (releaseVersions.has(versionKey))
      errors.push(`${label}: duplicate product version`);
    if (releaseVersionCodes.has(codeKey))
      errors.push(`${label}: duplicate product version code`);
    releaseIds.add(release.id);
    releaseVersions.add(versionKey);
    releaseVersionCodes.add(codeKey);
    if (!ids.has(release.productId))
      errors.push(`${label}: release references an unknown product`);
    if (!Number.isSafeInteger(release.sizeBytes))
      errors.push(`${label}: sizeBytes must be a safe integer`);
    if (!release.notes.en.length || !release.notes.id.length) {
      errors.push(`${label}: release notes are required in both locales`);
    }
    if (release.notes.en.length !== release.notes.id.length) {
      errors.push(`${label}: release-note translation counts differ`);
    }
    if (release.publicationStatus === 'draft' && release.downloadUrl !== null) {
      errors.push(`${label}: draft release must not expose a download URL`);
    }
    if (
      release.publicationStatus === 'published' &&
      !release.artifactVerified
    ) {
      errors.push(
        `${label}: a public download requires verified artifact metadata`,
      );
    }
    const evidence = options.artifactEvidence?.[release.id];
    if (evidence) {
      if (evidence.sizeBytes !== release.sizeBytes)
        errors.push(`${label}: actual artifact size does not match metadata`);
      if (evidence.sha256.toLowerCase() !== release.sha256)
        errors.push(
          `${label}: actual artifact SHA-256 does not match metadata`,
        );
    }
  }

  for (const product of parsedProducts) {
    if (product.releaseId === undefined) continue;
    const release = parsedReleases.find(
      (item) => item.id === product.releaseId,
    );
    if (!release) {
      errors.push(
        `product:${product.id}: releaseId references a missing or invalid release`,
      );
    } else if (release.productId !== product.id) {
      errors.push(
        `product:${product.id}: releaseId belongs to another product`,
      );
    }
  }

  return {
    errors,
    productCount: parsedProducts.length,
    releaseCount: parsedReleases.length,
  };
}
