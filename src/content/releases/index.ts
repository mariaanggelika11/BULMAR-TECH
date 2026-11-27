import { z } from 'zod';

export const releaseSchema = z
  .object({
    id: z.string().min(1),
    productId: z.string().min(1),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    versionCode: z.number().int().positive(),
    releaseDate: z.iso.date(),
    sizeBytes: z.number().int().positive(),
    minAndroid: z.string().min(1),
    minSdk: z.number().int().positive(),
    packageId: z.string().min(1),
    sha256: z.string().regex(/^[a-f0-9]{64}$/),
    signerSha256: z.string().regex(/^[a-f0-9]{64}$/),
    publicationStatus: z.enum(['draft', 'published']),
    artifactVerified: z.boolean(),
    downloadUrl: z.string().nullable(),
    notes: z.object({
      en: z.array(z.string().min(1)),
      id: z.array(z.string().min(1)),
    }),
  })
  .superRefine((release, context) => {
    if (
      release.publicationStatus === 'published' &&
      (!release.artifactVerified || !release.downloadUrl)
    ) {
      context.addIssue({
        code: 'custom',
        message:
          'Published releases require a verified artifact and download URL.',
      });
    }
    if (release.downloadUrl) {
      const expected = `/releases/${release.productId}/${release.version}/${release.productId}-${release.version}.apk`;
      if (release.downloadUrl !== expected) {
        context.addIssue({
          code: 'custom',
          path: ['downloadUrl'],
          message: `Use the immutable release path ${expected}`,
        });
      }
    }
  });

export type Release = z.infer<typeof releaseSchema>;

/**
 * The signed source artifact exists and its hash was checked locally.
 * This website has no provisioned VPS release file yet, so download stays disabled.
 * Upload/verify the immutable file first; then set downloadUrl and publish in a new build.
 */
export const releases: Release[] = [
  {
    id: 'dana-keluarga-1.0.1',
    productId: 'dana-keluarga',
    version: '1.0.1',
    versionCode: 2,
    releaseDate: '2026-11-27',
    sizeBytes: 3299870,
    minAndroid: 'Android 7.0+',
    minSdk: 24,
    packageId: 'com.bulmartech.danakeluarga',
    sha256: '3505b6377e3e8e639bf1622f0171b74ce26a5fb80bb6ee9281d96a6a22615004',
    signerSha256:
      '86259bebb0301dc8029b81a4d58c8edbab54923478143424fe6a764344bfa77b',
    publicationStatus: 'draft',
    artifactVerified: true,
    downloadUrl: null,
    notes: {
      en: ['Signed Android release prepared for direct website distribution.'],
      id: [
        'APK release bertanda tangan yang disiapkan untuk distribusi langsung melalui website.',
      ],
    },
  },
];

export function getPublishedRelease(productId: string): Release | undefined {
  return releases.find(
    (release) =>
      release.productId === productId &&
      release.publicationStatus === 'published',
  );
}
