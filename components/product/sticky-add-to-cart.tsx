"use client";

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Loader2 } from 'lucide-react';
import { getAddToCartUrl } from '@/lib/woocommerce/checkout';
import { formatPrice } from '@/lib/utils';

interface StickyAddToCartProps {
  productTitle: string;
  priceAmount: string;
  variantId: string | undefined;
  available: boolean;
  /** ID of the primary CTA element to observe */
  observeTargetId: string;
}

export function StickyAddToCart({
  productTitle,
  priceAmount,
  variantId,
  available,
  observeTargetId,
}: StickyAddToCartProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const handleAdd = () => {
    if (!variantId || isPending) return;
    setIsPending(true);
    window.location.href = getAddToCartUrl(variantId);
  };
  useEffect(() => {
    const target = document.getElementById(observeTargetId);
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = !entry.isIntersecting;
        setIsVisible(visible);
        // Broadcast so sibling floating elements (e.g. WhatsApp) can reposition
        window.dispatchEvent(
          new CustomEvent('sticky-cart-visibility', { detail: { visible } })
        );
      },
      { threshold: 0, rootMargin: '0px' }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
      // Ensure siblings reset when component unmounts (leaving product page)
      window.dispatchEvent(
        new CustomEvent('sticky-cart-visibility', { detail: { visible: false } })
      );
    };
  }, [observeTargetId]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="sticky-cart"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
          className="fixed bottom-0 left-0 w-full z-50 lg:hidden"
          role="complementary"
          aria-label="Añadir al carrito (barra flotante)"
        >
          {/* Gradient fade above bar for visual separation */}
          <div className="h-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />

          <div className="bg-black border-t border-neutral-800 px-4 py-4 flex items-center justify-between gap-4 safe-area-pb">
            {/* Left: product info */}
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-sans truncate">
                {productTitle}
              </span>
              <span className="text-sm font-sans tracking-widest text-brand-cream mt-0.5">
                {formatPrice(priceAmount)}
              </span>
            </div>

            {/* Right: compact CTA */}
            <button
              onClick={handleAdd}
              disabled={!available || isPending}
              className="flex items-center gap-2 bg-white text-black px-5 py-3 uppercase tracking-[0.2em] text-[10px] font-bold transition-all duration-300 hover:bg-luxury-gold disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 active:scale-95"
            >
              {isPending ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <ShoppingBag size={13} strokeWidth={1.5} />
              )}
              {!available ? 'Agotado' : isPending ? 'Añadiendo...' : 'Añadir'}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
