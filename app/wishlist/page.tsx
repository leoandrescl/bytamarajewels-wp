"use client";

import { useWishlistStore } from '@/store/use-wishlist';
import { ProductGrid } from '@/components/product/product-grid';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function WishlistPage() {
  const { items, mounted } = useWishlistStore();

  if (!mounted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center space-y-4">
          <div className="h-8 w-48 bg-white/5 rounded" />
          <div className="h-4 w-32 bg-white/5 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-[80vh]">
      <header className="mb-16 space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-cream font-light tracking-tight"
        >
          Tu Selección
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-neutral-500 uppercase tracking-[0.3em] text-[10px]"
        >
          {items.length} {items.length === 1 ? 'Pieza Guardada' : 'Piezas Guardadas'}
        </motion.p>
      </header>

      {items.length > 0 ? (
        <ProductGrid products={items} />
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center space-y-12 py-24 border-t border-white/5"
        >
          <div className="text-center space-y-4">
            <p className="text-xl md:text-2xl font-serif text-brand-cream/80 max-w-md mx-auto leading-relaxed italic">
              "Tu selección está vacía. Guarda tus piezas favoritas para encontrarlas más tarde."
            </p>
          </div>
          
          <Link 
            href="/collections/all"
            className="bg-brand-cream text-deep-black px-12 py-4 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-white transition-colors cursor-pointer"
          >
            Explorar Colecciones
          </Link>
        </motion.div>
      )}
    </div>
  );
}
