"use client";

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '../product/product-card';
import { ShopifyProduct } from '@/types/shopify';

export function ProductCarousel({ products }: { products: ShopifyProduct[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
  });

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback((emblaApi: any) => {
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  if (!products || products.length === 0) return null;

  return (
    <div className="relative group/carousel w-full px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
      {/* Scroll Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-[2px] lg:-ml-1">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex-[0_0_48%] sm:flex-[0_0_33.33%] lg:flex-[0_0_25%] min-w-0 pl-[2px] lg:pl-1"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Controls - Minimalist Hover Arrows */}
      {prevBtnEnabled && (
        <button
          onClick={scrollPrev}
          className="absolute left-10 top-1/2 -translate-y-1/2 z-20 p-4 text-brand-cream/40 hover:text-brand-cream opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hidden lg:block cursor-pointer"
          aria-label="Anterior"
        >
          <ChevronLeft strokeWidth={1} size={32} />
        </button>
      )}

      {nextBtnEnabled && (
        <button
          onClick={scrollNext}
          className="absolute right-10 top-1/2 -translate-y-1/2 z-20 p-4 text-brand-cream/40 hover:text-brand-cream opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hidden lg:block cursor-pointer"
          aria-label="Siguiente"
        >
          <ChevronRight strokeWidth={1} size={32} />
        </button>
      )}
    </div>
  );
}
