export type WCStoreImage = {
  id: number;
  src: string;
  alt?: string;
  name?: string;
};

export type WCStoreCategory = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: WCStoreImage | null;
  count?: number;
};

export type WCStorePrice = {
  price: string;
  regular_price: string;
  sale_price: string;
  currency_code: string;
  currency_symbol: string;
};

export type WCStoreVariation = {
  id: number;
  attributes: Array<{ name: string; value: string }>;
  is_in_stock: boolean;
  prices: WCStorePrice;
};

export type WCStoreProduct = {
  id: number;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  sku: string;
  permalink: string;
  is_in_stock: boolean;
  is_on_backorder: boolean;
  prices: WCStorePrice;
  images: WCStoreImage[];
  categories: WCStoreCategory[];
  variations?: WCStoreVariation[];
  attributes?: Array<{ name: string; terms: Array<{ name: string }> }>;
};

export type WPPage = {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  yoast_head_json?: {
    title?: string;
    description?: string;
  };
};
