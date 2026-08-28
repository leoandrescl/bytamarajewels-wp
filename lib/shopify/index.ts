import {
  ShopifyCollection,
  ShopifyPage,
  ShopifyProduct,
} from '@/types/shopify';
import { adaptCollection, adaptPage, adaptProduct } from '@/lib/woocommerce/adapter';
import { wpFetchSafe } from '@/lib/woocommerce/client';
import { WCStoreCategory, WCStoreProduct, WPPage } from '@/lib/woocommerce/types';

export type PredictiveSearchResult = {
  products: ShopifyProduct[];
  collections: ShopifyCollection[];
};

export type ShopData = {
  freeShippingThreshold: number;
  brand?: import('@/types/shopify').ShopifyBrand;
  name: string;
};

function mapSortKey(sortKey?: string, reverse?: boolean) {
  switch (sortKey) {
    case 'TITLE':
      return { orderby: 'title', order: reverse ? 'desc' : 'asc' };
    case 'PRICE':
      return { orderby: 'price', order: reverse ? 'desc' : 'asc' };
    case 'CREATED_AT':
    default:
      return { orderby: 'date', order: reverse ? 'asc' : 'desc' };
  }
}

async function getCategoryIdBySlug(slug: string): Promise<number | undefined> {
  const categories = await wpFetchSafe<WCStoreCategory[]>(
    '/wc/store/v1/products/categories',
    {
      searchParams: { per_page: 100 },
      revalidate: 300,
      tags: ['categories'],
    },
    []
  );

  return categories.find((category) => category.slug === slug)?.id;
}

export async function getCollections(cache?: RequestCache): Promise<ShopifyCollection[]> {
  const categories = await wpFetchSafe<WCStoreCategory[]>(
    '/wc/store/v1/products/categories',
    {
      cache,
      revalidate: 300,
      tags: ['categories'],
      searchParams: { per_page: 100 },
    },
    []
  );

  return categories
    .filter((category) => (category.count ?? 0) > 0)
    .map(adaptCollection);
}

export async function getProducts({
  collection,
  sortKey = 'CREATED_AT',
  reverse = false,
  tags = [],
  limit = 25,
  cache,
}: {
  collection?: string;
  sortKey?: string;
  reverse?: boolean;
  tags?: string[];
  limit?: number;
  cache?: RequestCache;
} = {}): Promise<{ products: ShopifyProduct[]; collection?: ShopifyCollection }> {
  const sort = mapSortKey(sortKey, reverse);
  const searchParams: Record<string, string | number | undefined> = {
    per_page: limit,
    orderby: sort.orderby,
    order: sort.order,
  };

  let activeCollection: ShopifyCollection | undefined;

  if (collection) {
    const categoryId = await getCategoryIdBySlug(collection);
    if (categoryId) {
      searchParams.category = categoryId;
      const categories = await getCollections(cache);
      activeCollection = categories.find((item) => item.handle === collection);
    }
  }

  const products = await wpFetchSafe<WCStoreProduct[]>(
    '/wc/store/v1/products',
    {
      cache,
      revalidate: 60,
      tags: [...tags, 'products'],
      searchParams,
    },
    []
  );

  return {
    products: products.map(adaptProduct),
    collection: activeCollection,
  };
}

export async function getProduct(
  handle: string,
  cache?: RequestCache
): Promise<ShopifyProduct | null> {
  const products = await wpFetchSafe<WCStoreProduct[]>(
    '/wc/store/v1/products',
    {
      cache,
      revalidate: 60,
      tags: ['products', `product-${handle}`],
      searchParams: { slug: handle, per_page: 1 },
    },
    []
  );

  const product = products[0];
  return product ? adaptProduct(product) : null;
}

export async function getPage(handle: string, cache?: RequestCache): Promise<ShopifyPage | null> {
  const pages = await wpFetchSafe<WPPage[]>(
    '/wp/v2/pages',
    {
      cache,
      revalidate: 300,
      tags: ['pages', `page-${handle}`],
      searchParams: { slug: handle, per_page: 1 },
    },
    []
  );

  const page = pages[0];
  return page ? adaptPage(page) : null;
}

export async function getPages(cache?: RequestCache): Promise<ShopifyPage[]> {
  const pages = await wpFetchSafe<WPPage[]>(
    '/wp/v2/pages',
    {
      cache,
      revalidate: 300,
      tags: ['pages'],
      searchParams: { per_page: 100 },
    },
    []
  );

  return pages.map(adaptPage);
}

export async function getPredictiveSearch(
  query: string,
  cache: RequestCache = 'no-store'
): Promise<PredictiveSearchResult> {
  if (!query.trim()) {
    return { products: [], collections: [] };
  }

  const [products, collections] = await Promise.all([
    wpFetchSafe<WCStoreProduct[]>(
      '/wc/store/v1/products',
      {
        cache,
        searchParams: { search: query, per_page: 6 },
      },
      []
    ),
    getCollections(cache),
  ]);

  const normalized = query.toLowerCase();

  return {
    products: products.map(adaptProduct),
    collections: collections.filter(
      (collection) =>
        collection.title.toLowerCase().includes(normalized) ||
        collection.handle.toLowerCase().includes(normalized)
    ),
  };
}

export function sortProductsByStock(
  products: ShopifyProduct[],
  isManual?: boolean
): ShopifyProduct[] {
  if (isManual) {
    return products;
  }

  return [...products].sort(
    (a, b) => (b.totalInventory || 0) - (a.totalInventory || 0)
  );
}

export async function getProductRecommendations(
  productId: string,
  cache: RequestCache = 'force-cache'
): Promise<{ products: ShopifyProduct[] }> {
  const { products } = await getProducts({ limit: 8, cache });
  return {
    products: products.filter((product) => product.id !== productId).slice(0, 4),
  };
}

export async function getShopData(): Promise<ShopData> {
  return {
    name: 'By Tamara Jewels',
    freeShippingThreshold: 50000,
  };
}
