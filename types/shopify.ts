export type ShopifyProduct = {
  id: string;
  title: string;
  productType: string;
  totalInventory: number;
  availableForSale: boolean;
  handle: string;
  descriptionHtml: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  featuredImage?: {
    url: string;
    altText: string;
    width: number;
    height: number;
  };
  images?: {
    edges: Array<{
      node: {
        url: string;
        altText: string;
        width: number;
        height: number;
      };
    }>;
  };
  media?: {
    edges: Array<{
      node: {
        sources?: Array<{
          url: string;
          format: string;
          mimeType: string;
        }>;
      };
    }>;
  };
  variants?: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        availableForSale: boolean;
        price: {
          amount: string;
          currencyCode: string;
        };
      };
    }>;
  };
  seo?: {
    title: string;
    description: string;
  };
  collections?: {
    edges: Array<{
      node: {
        title: string;
        handle: string;
      };
    }>;
  };
};

export type ShopifyCollection = {
  handle: string;
  title: string;
  description: string;
  image?: {
    url: string;
    altText: string;
    width: number;
    height: number;
  };
};

export type ShopifyPage = {
  id: string;
  title: string;
  handle: string;
  body: string;
  bodySummary: string;
  seo?: {
    title: string;
    description: string;
  };
};

export type ShopifyBrand = {
  logo?: {
    image: {
      url: string;
      altText: string;
      width: number;
      height: number;
    };
  };
};

export type ShopifyShop = {
  name: string;
  brand?: ShopifyBrand;
  paymentSettings: {
    currencyCode: string;
  };
};

export type ShopifyGraphQLError = {
  message: string;
};

export type ShopifyGraphQLResponse<T> = {
  data?: T;
  errors?: ShopifyGraphQLError[];
  extensions?: any;
};

export type ShopifyCart = {
  id: string;
  checkoutUrl: string;
  cost: {
    subtotalAmount: {
      amount: string;
      currencyCode: string;
    };
    totalAmount: {
      amount: string;
      currencyCode: string;
    };
  };
  lines: {
    edges: Array<{
      node: ShopifyCartItem;
    }>;
  };
  totalQuantity: number;
};

export type ShopifyCartItem = {
  id: string;
  quantity: number;
  cost: {
    totalAmount: {
      amount: string;
      currencyCode: string;
    };
  };
  merchandise: {
    id: string;
    title: string;
    product: {
      title: string;
      handle: string;
      featuredImage?: {
        url: string;
        altText: string;
      };
    };
  };
};
