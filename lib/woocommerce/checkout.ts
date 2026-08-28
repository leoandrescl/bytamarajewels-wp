export function getAddToCartUrl(variantId: string) {
  const base = process.env.NEXT_PUBLIC_WP_URL || 'https://cms.bytamarajewels.cl';

  if (variantId.startsWith('var:')) {
    const [, productId, variationId] = variantId.split(':');
    return `${base}/?add-to-cart=${productId}&variation_id=${variationId}`;
  }

  const productId = variantId.replace(/^wc:/, '');
  return `${base}/?add-to-cart=${productId}`;
}
