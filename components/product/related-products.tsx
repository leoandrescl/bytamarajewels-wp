import { getProductRecommendations } from '@/lib/shopify';
import { ProductGrid } from './product-grid';

export async function RelatedProducts({ productId }: { productId: string }) {
  const { products: recommendations } = await getProductRecommendations(productId);

  if (recommendations.length === 0) return null;

  return (
    <section className="mt-12 md:mt-32 pt-8 md:pt-16 border-t border-white/5">
      <h2 className="text-xl md:text-3xl font-serif text-brand-cream mb-8 md:mb-12 tracking-wide">
        También te podría gustar
      </h2>
      <ProductGrid products={recommendations.slice(0, 3)} />
    </section>
  );
}
