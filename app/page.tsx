import { Metadata } from 'next';
import { Suspense } from 'react';
import { getProducts, sortProductsByStock } from '@/lib/shopify';
import { Hero } from '@/components/layout/hero';
import { DesignIdentity } from '@/components/home/DesignIdentity';
import { DetallesPerduran } from '@/components/home/DetallesPerduran';
import { BrandPillars } from '@/components/home/BrandPillars';
import { ProductCarousel } from '@/components/home/product-carousel';

export const metadata: Metadata = {
  title: 'By Tamara Jewels | Joyería de Autor & Diseño Exclusivo',
  description:
    'Diseño con alma. Cada pieza de By Tamara Jewels es una declaración de identidad propia, forjada con materias primas nobles y un lenguaje visual único.',
  openGraph: {
    title: 'By Tamara Jewels | Selección de Autor',
    description:
      'Joyas con identidad propia. Diseños exclusivos forjados para quienes buscan piezas únicas que trascienden el tiempo.',
    images: ['/og-image.jpg'],
  },
};

async function FeaturedSelection() {
  const { products: rawItems } = await getProducts({
    collection: 'home-featured',
    limit: 6,
    tags: ['products'],
  });

  let featuredProducts = sortProductsByStock(rawItems);

  if (featuredProducts.length === 0) {
    const { products: fallbackItems } = await getProducts({ limit: 6, tags: ['products'] });
    featuredProducts = sortProductsByStock(fallbackItems);
  }

  if (featuredProducts.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-16 md:py-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-brand-cream text-center tracking-wider">
          Selección de Autor
        </h2>
      </div>
      <ProductCarousel products={featuredProducts} />
    </section>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-transparent w-full">
      <Hero />

      <DesignIdentity />

      <Suspense fallback={<div className="h-[400px] w-full animate-pulse bg-neutral-950" />}>
        <FeaturedSelection />
      </Suspense>

      <DetallesPerduran />
      <BrandPillars />
    </main>
  );
}
