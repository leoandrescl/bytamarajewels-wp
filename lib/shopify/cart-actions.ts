"use server";

import { ShopifyCart } from '@/types/shopify';

export async function getCart(): Promise<ShopifyCart | undefined> {
  return undefined;
}

export async function addToCart(_variantId: string): Promise<ShopifyCart | undefined> {
  return undefined;
}

export async function updateCartQuantity(
  _lineId: string,
  _quantity: number
): Promise<ShopifyCart | undefined> {
  return undefined;
}

export async function removeFromCart(_lineIds: string[]): Promise<ShopifyCart | undefined> {
  return undefined;
}
