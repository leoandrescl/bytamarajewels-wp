"use client";

import { useState } from 'react';
import { ShopifyProduct } from '@/types/shopify';
import { getAddToCartUrl } from '@/lib/woocommerce/checkout';
import { motion, AnimatePresence } from 'framer-motion';

export function ProductCardActions({ product }: { product: ShopifyProduct }) {
  const [isPending, setIsPending] = useState(false);
  const [showVariants, setShowVariants] = useState(false);
  const variants = product.variants?.edges || [];
  const isAvailable = product.availableForSale;
  
  // If product has only 1 variant (Default Title) or doesn't have options
  const hasMultipleVariants = variants.length > 1;
  const firstVariantId = variants[0]?.node?.id;

  const handleQuickAdd = (variantId: string | undefined, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!variantId) return;
    setIsPending(true);
    window.location.href = getAddToCartUrl(variantId);
  };

  const handlePrimaryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAvailable) return;

    if (hasMultipleVariants) {
      setShowVariants(true);
    } else {
      handleQuickAdd(firstVariantId, e);
    }
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowVariants(false);
  };

  return (
    <div className="absolute bottom-0 left-0 w-full p-2 lg:p-3 z-30 flex flex-col justify-end" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
      <AnimatePresence mode="wait">
        {showVariants ? (
          <motion.div 
            key="variants-modal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full bg-deep-black/90 backdrop-blur-md p-3 border border-white/10"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium">Elegir Medida</span>
              <button 
                onClick={handleCancel}
                className="text-neutral-500 hover:text-white cursor-pointer px-2"
                aria-label="Cerrar opciones"
              >
                ✕
              </button>
            </div>
            
            <div className="flex flex-wrap gap-1.5 justify-center">
              {variants.map(({ node }) => (
                <button
                  key={node.id}
                  disabled={!node.availableForSale || isPending}
                  onClick={(e) => handleQuickAdd(node.id, e)}
                  className={`py-2 px-3 text-[9px] sm:text-[10px] tracking-widest uppercase transition-colors flex-1 min-w-[30%] ${
                    node.availableForSale 
                      ? 'bg-white/10 hover:bg-luxury-gold hover:text-black text-brand-cream cursor-pointer' 
                      : 'bg-white/5 opacity-50 cursor-not-allowed text-neutral-500'
                  }`}
                >
                  {node.title}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="primary-btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handlePrimaryClick}
            disabled={!isAvailable || isPending}
            className={`w-full py-3 lg:py-3.5 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 ${
              isAvailable 
                ? 'bg-black/90 backdrop-blur-sm text-brand-cream hover:bg-luxury-gold hover:text-black cursor-pointer' 
                : 'bg-black/60 text-neutral-500 cursor-not-allowed'
            }`}
          >
            {isPending ? 'Añadiendo...' : (!isAvailable ? 'Agotado' : (hasMultipleVariants ? 'Elegir Medida' : 'Añadir +'))}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
