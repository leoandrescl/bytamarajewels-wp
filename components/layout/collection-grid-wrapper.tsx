"use client";

import { useState, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { UniversalFilterDrawer } from './search/universal-filter-drawer';
import { ProductGrid } from '@/components/product/product-grid';
import { SortSelect, deriveProductTypes } from './search/sort-select';
import { SlidersHorizontal, X } from 'lucide-react';
import { ShopifyCollection, ShopifyProduct } from '@/types/shopify';

export function CollectionGridWrapper({ 
  products, 
  collections 
}: { 
  products: ShopifyProduct[]; 
  collections: ShopifyCollection[];
}) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeType = searchParams.get('type') || '';

  // Derive unique product types WITH counts from the FULL product list
  const productTypes = useMemo(() => deriveProductTypes(products), [products]);

  // Filter products by active type (client-side, instant — no dead-ends)
  const filteredProducts = useMemo(() => {
    if (!activeType) return products;
    return products.filter(
      (p) => p.productType?.trim().toLowerCase() === activeType.toLowerCase()
    );
  }, [products, activeType]);

  const handleRemoveType = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('type');
    const url = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    router.push(url, { scroll: false });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Universal Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 py-6 mb-6">
        <button 
          onClick={() => setIsFiltersOpen(true)}
          className="flex items-center space-x-3 text-neutral-400 hover:text-brand-cream transition-colors group cursor-pointer"
        >
          <SlidersHorizontal size={14} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
          <span className="text-[10px] tracking-[0.2em] uppercase font-light">Filtrar Por</span>
        </button>

        <SortSelect />
      </div>

      {/* Active Filters Badges */}
      {activeType && (
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="inline-flex items-center space-x-2 border border-luxury-gold bg-luxury-gold/5 px-4 py-2 text-luxury-gold">
            <span className="text-[10px] tracking-[0.2em] uppercase font-medium">{activeType}</span>
            <button onClick={handleRemoveType} className="hover:text-white transition-colors cursor-pointer" aria-label="Remover filtro">
              <X size={12} strokeWidth={2} />
            </button>
          </div>
        </div>
      )}

      {/* Product Matrix - Now Full Width */}
      <div className="w-full">
        <div className="flex justify-between items-center mb-6">
          <p className="text-[10px] tracking-[0.25em] uppercase text-neutral-500 font-sans">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Pieza' : 'Piezas'}
          </p>
        </div>

        <ProductGrid products={filteredProducts} />
      </div>

      {/* Universal Filters Drawer (Mobile & Desktop) */}
      <UniversalFilterDrawer 
        collections={collections}
        productTypes={productTypes}
        resultsCount={filteredProducts.length} 
        isOpen={isFiltersOpen}
        setIsOpen={setIsFiltersOpen}
      />
    </div>
  );
}
