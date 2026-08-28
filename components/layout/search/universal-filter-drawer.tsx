"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShopifyCollection } from '@/types/shopify';
import { X } from 'lucide-react';

export function UniversalFilterDrawer({ 
  collections, 
  productTypes,
  resultsCount,
  isOpen,
  setIsOpen
}: { 
  collections: ShopifyCollection[];
  productTypes: { type: string; count: number }[];
  resultsCount: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get('sortKey') || 'CREATED_AT';
  const currentReverse = searchParams.get('reverse') === 'true';

  const handleTypeFilter = (type: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const activeType = searchParams.get('type') || '';
    if (type === activeType) params.delete('type');
    else params.set('type', type);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Lock scroll and handle Escape key when drawer is open
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'auto';
      return;
    }
    
    document.body.style.overflow = 'hidden';
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    
    window.addEventListener('keydown', handleKeyDown);
    
    return () => { 
      document.body.style.overflow = 'auto'; 
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, setIsOpen]);

  const handleClear = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('type');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100]">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-deep-black/60 backdrop-blur-sm cursor-pointer"
          />

          {/* Left Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute left-0 top-0 h-screen w-full sm:w-[400px] bg-black border-r border-white/10 flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 md:p-8 flex items-center justify-between border-b border-white/5">
              <h2 className="text-[14px] uppercase tracking-[0.3em] text-brand-cream font-sans font-medium">Filtros</h2>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-2 text-neutral-500 hover:text-white transition-transform hover:rotate-90 hover:scale-110"
              >
                <X size={20} strokeWidth={1} />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col space-y-12 no-scrollbar">
              
              {/* Colecciones as Accordion/List */}
              <section>
                <h3 className="text-luxury-gold uppercase tracking-[0.3em] text-[10px] mb-6 font-medium font-sans">
                  Categorías
                </h3>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/collections/all"
                      className={`text-[12px] uppercase tracking-[0.2em] transition-all flex items-center ${
                        pathname === '/collections/all' || pathname === '/collections'
                          ? 'text-luxury-gold font-medium'
                          : 'text-neutral-400 hover:text-brand-cream font-light'
                      }`}
                    >
                      Ver Todo
                    </Link>
                  </li>
                  {collections.map(col => {
                    const isActive = pathname.includes(col.handle);
                    return (
                      <li key={col.handle}>
                        <Link
                          href={`/collections/${col.handle}`}
                          className={`text-[12px] uppercase tracking-[0.2em] transition-all flex items-center ${
                            isActive
                              ? 'text-luxury-gold font-medium'
                              : 'text-neutral-400 hover:text-brand-cream font-light'
                          }`}
                        >
                          {col.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Dynamic Type Filter */}
              {productTypes.length > 1 && (
                <section>
                  <h3 className="text-luxury-gold uppercase tracking-[0.3em] text-[10px] mb-6 font-medium font-sans">
                    Tipo de Pieza
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {productTypes.map(({ type, count }) => {
                      const isActive = (searchParams.get('type') || '') === type;
                      return (
                        <button
                          key={type}
                          onClick={() => handleTypeFilter(type)}
                          className={`py-3 px-4 text-[10px] tracking-[0.2em] uppercase transition-all flex justify-between items-center border ${
                            isActive
                              ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold'
                              : 'border-white/5 text-neutral-400 hover:border-white/20'
                          }`}
                        >
                          <span className={`${isActive ? 'font-medium' : 'font-light'}`}>{type}</span>
                          <span className={`text-[9px] tabular-nums ${isActive ? 'opacity-100' : 'opacity-40'}`}>({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

            </div>

            {/* Footer Action */}
            <div className="p-6 md:p-8 border-t border-white/5 bg-black/40 backdrop-blur-md flex gap-4">
              <button
                onClick={handleClear}
                className="flex-1 py-4 text-[10px] uppercase tracking-[0.2em] text-neutral-500 hover:text-brand-cream transition-colors"
              >
                Limpiar
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex-[2] bg-brand-cream text-deep-black py-4 uppercase tracking-[0.3em] text-[10px] font-medium hover:bg-white transition-all text-center"
              >
                Ver {resultsCount} {resultsCount === 1 ? 'Pieza' : 'Piezas'}
              </button>
            </div>
            
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
