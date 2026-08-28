import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCollections, getProducts, sortProductsByStock } from '@/lib/shopify';
import { ShopifyCollection } from '@/types/shopify';
import { ProductGrid } from '@/components/product/product-grid';
import { Suspense } from 'react';

export async function generateMetadata({ params, searchParams }: { 
  params: Promise<{ handle: string }>,
  searchParams: Promise<{ collection?: string }>
}): Promise<Metadata> {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  
  const activeHandle = resolvedSearchParams.collection || resolvedParams.handle;
  const isAll = activeHandle === 'all';

  if (isAll) {
    return {
      title: 'Alta Joyería',
      description: 'Descubre nuestra colección completa de piezas de autor. Elegancia atemporal diseñada en Chile.'
    };
  }

  const collections = await getCollections();
  const collection = collections.find(c => c.handle === activeHandle);

  if (!collection) {
    return { title: 'Colección' };
  }

  return {
    title: `Colección ${collection.title}`,
    description: collection.description || `Explora nuestra selección exclusiva de ${collection.title.toLowerCase()}.`,
    openGraph: {
      title: `Colección ${collection.title}`,
      description: collection.description,
      type: 'website',
    }
  };
}

/*
export async function generateStaticParams() {
  const collections = await getCollections();
  const params = collections.map(collection => ({
    handle: collection.handle
  }));

  // Force an 'all' route inside SSG compilation
  params.push({ handle: 'all' });

  return params;
}
*/

import { CollectionGridWrapper } from '@/components/layout/collection-grid-wrapper';

async function CollectionProducts({ 
  handle, 
  isAll, 
  collections,
  sortKey,
  reverse
}: { 
  handle: string; 
  isAll: boolean;
  collections: ShopifyCollection[];
  sortKey?: string;
  reverse?: boolean;
}) {
  const { products: rawProducts } = await getProducts({ 
    collection: isAll ? undefined : handle,
    sortKey,
    reverse,
    cache: 'no-store'
  });

  const products = sortProductsByStock(rawProducts);

  if (products.length === 0) {
    return (
      <div className="flex-1 py-24 flex items-center justify-center">
        <p className="text-sm tracking-widest uppercase text-neutral-500 font-sans font-sans">Aún no hay obras disponibles en esta selección.</p>
      </div>
    );
  }

  return (
    <CollectionGridWrapper 
      products={products} 
      collections={collections} 
    />
  );
}

export default async function CollectionPage({ 
  params,
  searchParams 
}: { 
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ 
    sortKey?: string; 
    reverse?: string;
    collection?: string;
  }>;
}) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  
  const sortKey = resolvedSearchParams.sortKey;
  const reverse = resolvedSearchParams.reverse === 'true';
  const queryCollection = resolvedSearchParams.collection;

  const isAll = resolvedParams.handle === 'all';
  const collections = await getCollections('no-store');
  
  // The active collection is either from the query param or the route handle
  const activeHandle = queryCollection || resolvedParams.handle;
  const collection = activeHandle === 'all' ? null : collections.find(c => c.handle === activeHandle);

  if (activeHandle !== 'all' && !collection) {
    notFound();
  }

  const titleText = collection ? collection.title : 'Alta Joyería';

  return (
    <div className="pt-6 pb-24 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 w-full min-h-screen">
      
      {/* Editorial Header */}
      <header className="pb-8 md:pb-10 flex flex-col items-center md:items-start text-center md:text-left border-b border-brand-cream/10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-brand-cream font-light mb-2 capitalize">
          {titleText}
        </h1>
        {collection?.description && (
          <p className="max-w-xl text-brand-cream/60 font-sans leading-relaxed mt-2 text-sm md:text-base font-light">
            {collection.description}
          </p>
        )}
      </header>
      
      {/* Product Display Matrix with Suspense for Streaming Efficiency */}
      <Suspense fallback={
        <div className="flex items-center justify-center py-24">
          <div className="animate-pulse text-sm tracking-[0.3em] uppercase text-neutral-500 font-sans">Cargando Colección...</div>
        </div>
      } key={`${activeHandle}-${sortKey}-${reverse}`}>
        <CollectionProducts 
          handle={activeHandle} 
          isAll={activeHandle === 'all'} 
          collections={collections}
          sortKey={sortKey}
          reverse={reverse}
        />
      </Suspense>
    </div>
  );
}
