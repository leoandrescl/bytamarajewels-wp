"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDebounce } from 'use-debounce';
import { fetchPredictiveSearch } from '@/lib/shopify/search-actions';
import { PredictiveSearchResult } from '@/lib/shopify/index';
import Link from 'next/link';
import { LuxuryImage } from '../common/luxury-image';
import { formatPrice } from '@/lib/utils';

export function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [debouncedQuery] = useDebounce(query, 300);
  const [results, setResults] = useState<PredictiveSearchResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults(null);
      return;
    }
    
    let active = true;
    const fetchSearch = async () => {
      setIsSearching(true);
      try {
        const data = await fetchPredictiveSearch(debouncedQuery);
        if (active) setResults(data);
      } finally {
        if (active) setIsSearching(false);
      }
    };
    fetchSearch();
    return () => { active = false; };
  }, [debouncedQuery]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'auto';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = 'auto';
      setQuery('');
      setResults(null);
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen, onClose]);

  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVars = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col bg-deep-black/95 backdrop-blur-xl"
        >
          <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col h-full">
            <div className="flex justify-end mb-8">
              <button onClick={onClose} className="text-neutral-400 hover:text-white uppercase tracking-widest text-xs transition-colors">Cerrar</button>
            </div>
            
            <div className="relative mb-12">
              <input
                type="text"
                autoFocus
                placeholder="Buscar joyas..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-b-2 border-neutral-800 focus:border-luxury-gold text-4xl md:text-6xl font-serif text-brand-cream placeholder-neutral-700 py-4 outline-none transition-colors"
              />
              {isSearching && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2">
                   <span className="animate-pulse text-luxury-gold text-sm tracking-widest uppercase">Buscando...</span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar">
              {results && (results.products.length > 0 || results.collections.length > 0) ? (
                <motion.div variants={containerVars} initial="hidden" animate="show" className="space-y-12 pb-16">
                  {results.collections.length > 0 && (
                    <div>
                      <h3 className="text-neutral-500 uppercase tracking-widest text-xs mb-6">Colecciones Sugeridas</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                        {results.collections.map(col => (
                          <motion.div key={col.handle} variants={itemVars}>
                            <Link href={`/?collection=${col.handle}`} onClick={onClose} className="group block" prefetch={true}>
                              <div className="relative aspect-[4/3] bg-black mb-3 overflow-hidden">
                                {col.image && <LuxuryImage src={col.image.url} alt={col.image.altText || ''} fill sizes="33vw" />}
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                              </div>
                              <p className="text-sm font-light text-brand-cream group-hover:text-luxury-gold transition-colors">{col.title}</p>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.products.length > 0 && (
                    <div>
                      <h3 className="text-neutral-500 uppercase tracking-widest text-xs mb-6">Piezas Sugeridas</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {results.products.map(prod => (
                          <motion.div key={prod.id} variants={itemVars}>
                            <Link href={`/product/${prod.handle}`} onClick={onClose} className="group block" prefetch={true}>
                              <div className="relative aspect-[4/5] bg-black mb-3 overflow-hidden">
                                {prod.featuredImage && <LuxuryImage src={prod.featuredImage.url} alt={prod.title} fill sizes="25vw" />}
                              </div>
                              <p className="text-xs font-light text-brand-cream truncate group-hover:text-luxury-gold transition-colors">{prod.title}</p>
                              <p className="text-xs text-neutral-500 mt-1">
                                {formatPrice(prod.priceRange.minVariantPrice.amount)}
                              </p>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                debouncedQuery.length > 2 && !isSearching && (
                  <div className="text-center py-20 text-neutral-500 font-light">
                    No encontramos resultados exactos para "{debouncedQuery}". Prueba con otros términos.
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
