import { describe, expect, it } from 'vitest';
import { products } from '../src/content/products';
import { releases } from '../src/content/releases';
import {
  isSafeLocalAsset,
  validateContent,
} from '../src/lib/schemas/content-validation';
import { parseSiteUrl } from '../src/lib/schemas/site';

const assetExists = () => true;
const input = () => structuredClone({ products, releases });

describe('content integrity', () => {
  it('accepts complete bilingual content and an intentionally unpublished release', () => {
    expect(validateContent(input(), { assetExists }).errors).toEqual([]);
  });

  it('rejects duplicate product IDs and slugs', () => {
    const data = input();
    data.products.push(structuredClone(data.products[0]));
    const errors = validateContent(data, { assetExists }).errors.join('\n');
    expect(errors).toContain('duplicate product ID');
    expect(errors).toContain('duplicate product slug');
  });

  it('rejects missing translations and drafts in the public product list', () => {
    const data = input();
    data.products[0].publicationStatus = 'draft';
    data.products[1].content.id.description = '';
    const errors = validateContent(data, { assetExists }).errors.join('\n');
    expect(errors).toContain('draft product');
    expect(errors).toContain('content.id.description');
  });

  it('rejects unapproved application addresses and missing assets', () => {
    const data = input();
    data.products[0].applicationUrl =
      'https://connect.bulmar.tech.attacker.test/';
    data.products[0].logo = '/products/missing.svg';
    const errors = validateContent(data, {
      assetExists: () => false,
    }).errors.join('\n');
    expect(errors).toContain('approved HTTPS');
    expect(errors).toContain('missing local asset');
  });

  it('rejects traversal, encoded traversal, external paths, and query strings', () => {
    for (const unsafe of [
      '/../private.png',
      '/products/../../private.png',
      '/products/%2e%2e/private.png',
      '/products/./image.png',
      '//external.example.test/image.png',
      'https://external.example.test/image.png',
      '/products\\image.png',
      '/products/image.png?token=secret',
      '/products/image.png#fragment',
      '/products//image.png',
    ]) {
      expect(isSafeLocalAsset(unsafe), unsafe).toBe(false);
    }
    expect(isSafeLocalAsset('/products/mirth-connect/overview.webp')).toBe(
      true,
    );
  });

  it('rejects releases referring to missing products and duplicated versions', () => {
    const data = input();
    data.releases.push({ ...data.releases[0], id: 'different-record' });
    data.releases.push({
      ...data.releases[0],
      id: 'unknown-record',
      productId: 'missing-product',
    });
    const errors = validateContent(data, { assetExists }).errors.join('\n');
    expect(errors).toContain('duplicate product version');
    expect(errors).toContain('unknown product');
  });

  it('rejects missing or cross-product release references', () => {
    const data = input();
    data.products[0].releaseId = 'missing-release';
    data.products[1].releaseId = data.releases[0].id;
    const errors = validateContent(data, { assetExists }).errors.join('\n');
    expect(errors).toContain('releaseId references a missing');
    expect(errors).toContain('releaseId belongs to another product');
  });

  it('rejects a published release without an actual immutable download path', () => {
    const data = input();
    data.releases[0].publicationStatus = 'published';
    data.releases[0].downloadUrl = null;
    expect(validateContent(data, { assetExists }).errors.join('\n')).toContain(
      'download URL',
    );
    data.releases[0].downloadUrl = '/releases/latest.apk';
    expect(validateContent(data, { assetExists }).errors.join('\n')).toContain(
      'immutable release path',
    );
  });

  it('rejects mismatched actual APK size and checksum evidence', () => {
    const data = input();
    const release = data.releases[0];
    const errors = validateContent(data, {
      assetExists,
      artifactEvidence: {
        [release.id]: {
          sizeBytes: release.sizeBytes + 1,
          sha256: '0'.repeat(64),
        },
      },
    }).errors.join('\n');
    expect(errors).toContain('actual artifact size');
    expect(errors).toContain('actual artifact SHA-256');
  });

  it('rejects unverified public downloads and draft download URLs', () => {
    const data = input();
    const release = data.releases[0];
    release.downloadUrl = `/releases/${release.productId}/${release.version}/${release.productId}-${release.version}.apk`;
    expect(validateContent(data, { assetExists }).errors.join('\n')).toContain(
      'draft release must not expose',
    );
    release.publicationStatus = 'published';
    release.artifactVerified = false;
    expect(validateContent(data, { assetExists }).errors.join('\n')).toContain(
      'verified artifact',
    );
  });
});

describe('site URL configuration', () => {
  it('accepts the default public origin and explicit local development origins', () => {
    expect(parseSiteUrl(undefined)).toBe('https://bulmar.tech');
    expect(parseSiteUrl('https://bulmar.tech/')).toBe('https://bulmar.tech');
    expect(parseSiteUrl('http://localhost:3000')).toBe('http://localhost:3000');
    expect(parseSiteUrl('http://127.0.0.1:3000/')).toBe(
      'http://127.0.0.1:3000',
    );
  });

  it('rejects unsafe schemes, credentials, path prefixes, and malformed values without echoing input', () => {
    for (const value of [
      '',
      'not-a-url',
      'javascript:alert(1)',
      'ftp://bulmar.tech',
      'http://bulmar.tech',
      'https://user:secret@bulmar.tech',
      'https://bulmar.tech/en',
      'https://bulmar.tech?token=secret',
      'https://bulmar.tech/#fragment',
    ]) {
      expect(() => parseSiteUrl(value)).toThrow('Invalid SITE_URL');
    }
    try {
      parseSiteUrl('https://user:secret@bulmar.tech');
    } catch (error) {
      expect(String(error)).not.toContain('secret');
    }
  });
});
