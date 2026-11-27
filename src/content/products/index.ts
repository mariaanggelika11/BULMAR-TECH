import { mirthConnect } from './mirth-connect';
import { planYourWedding } from './plan-your-wedding';
import { scanDriverLicense } from './scan-driver-license';
import { autoid } from './autoid';
import { danaKeluarga } from './dana-keluarga';
import { sainora } from './sainora';
import { productSchema, type Product } from './schema';

export { productSchema };
export type { Product };

/** Editorial order; adding a product does not require changes to page templates. */
export const products: Product[] = [
  mirthConnect,
  planYourWedding,
  scanDriverLicense,
  autoid,
  danaKeluarga,
  sainora,
];

export function getProduct(slug: string): Product | undefined {
  return products.find(
    (product) =>
      product.slug === slug && product.publicationStatus === 'published',
  );
}
