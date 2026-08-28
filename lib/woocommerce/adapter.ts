import {
  ShopifyBrand,
  ShopifyCollection,
  ShopifyPage,
  ShopifyProduct,
} from '@/types/shopify';
import { WCStoreCategory, WCStoreProduct } from './types';

function imageFromSrc(src: string, alt: string) {
  return {
    url: src,
    altText: alt,
    width: 1200,
    height: 1600,
  };
}

export function adaptProduct(product: WCStoreProduct): ShopifyProduct {
  const images = product.images?.length
    ? product.images
    : [{ id: 0, src: '', alt: product.name }];

  const variantEdges =
    product.variations && product.variations.length > 0
      ? product.variations.map((variation) => ({
          node: {
            id: `var:${product.id}:${variation.id}`,
            title:
              variation.attributes.map((attr) => attr.value).join(' / ') ||
              'Variante',
            availableForSale: variation.is_in_stock,
            price: {
              amount: variation.prices.price || product.prices.price,
              currencyCode: variation.prices.currency_code || 'CLP',
            },
          },
        }))
      : [
          {
            node: {
              id: `wc:${product.id}`,
              title: 'Default Title',
              availableForSale: product.is_in_stock,
              price: {
                amount: product.prices.price,
                currencyCode: product.prices.currency_code || 'CLP',
              },
            },
          },
        ];

  return {
    id: String(product.id),
    title: product.name,
    handle: product.slug,
    productType: product.categories?.[0]?.name || '',
    totalInventory: product.is_in_stock ? 1 : 0,
    availableForSale: product.is_in_stock,
    descriptionHtml: product.description || product.short_description || '',
    priceRange: {
      minVariantPrice: {
        amount: product.prices.price,
        currencyCode: product.prices.currency_code || 'CLP',
      },
    },
    featuredImage: product.images[0]?.src
      ? imageFromSrc(product.images[0].src, product.images[0].alt || product.name)
      : undefined,
    images: {
      edges: images
        .filter((image) => image.src)
        .map((image) => ({
          node: imageFromSrc(image.src, image.alt || product.name),
        })),
    },
    variants: { edges: variantEdges },
    collections: product.categories?.length
      ? {
          edges: product.categories.map((category) => ({
            node: {
              title: category.name,
              handle: category.slug,
            },
          })),
        }
      : undefined,
    seo: {
      title: product.name,
      description: product.short_description?.replace(/<[^>]+>/g, '') || '',
    },
  };
}

export function adaptCollection(category: WCStoreCategory): ShopifyCollection {
  return {
    handle: category.slug,
    title: category.name,
    description: category.description || '',
    image: category.image?.src
      ? imageFromSrc(category.image.src, category.image.alt || category.name)
      : undefined,
  };
}

export function adaptPage(page: {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  yoast_head_json?: { title?: string; description?: string };
}): ShopifyPage {
  return {
    id: String(page.id),
    title: page.title.rendered.replace(/<[^>]+>/g, ''),
    handle: page.slug,
    body: page.content.rendered,
    bodySummary: page.excerpt.rendered.replace(/<[^>]+>/g, ''),
    seo: {
      title: page.yoast_head_json?.title || page.title.rendered.replace(/<[^>]+>/g, ''),
      description:
        page.yoast_head_json?.description ||
        page.excerpt.rendered.replace(/<[^>]+>/g, ''),
    },
  };
}

export function defaultShopBrand(): ShopifyBrand | undefined {
  return undefined;
}
