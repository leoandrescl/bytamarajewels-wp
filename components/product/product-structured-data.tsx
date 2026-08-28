import { ShopifyProduct } from '@/types/shopify';

export function ProductStructuredData({ product }: { product: ShopifyProduct }) {
  const price = product.priceRange.minVariantPrice;
  const imageUrl = product.featuredImage?.url || product.images?.edges[0]?.node?.url;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.descriptionHtml.replace(/<[^>]*>?/gm, '').slice(0, 160),
    image: imageUrl,
    sku: product.id.split('/').pop(),
    brand: {
      '@type': 'Brand',
      name: 'By Tamara Jewels'
    },
    offers: {
      '@type': 'Offer',
      price: price.amount,
      priceCurrency: 'CLP',
      availability: 'https://schema.org/InStock',
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/product/${product.handle}`
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
