import { MetadataRoute } from 'next';
import { getProducts, getCollections } from '@/lib/shopify/index';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bytamarajewels.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [productsData, collections] = await Promise.all([
    getProducts({}),
    getCollections()
  ]);

  const products = productsData.products;

  const productUrls = products.map((product) => ({
    url: `${baseUrl}/product/${product.handle}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }));

  const collectionUrls = collections.map((collection) => ({
    url: `${baseUrl}/?collection=${collection.handle}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...productUrls,
    ...collectionUrls,
  ];
}
