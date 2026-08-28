"use client";

import { useState } from 'react';
import { useWishlistStore } from '@/store/use-wishlist';
import { useToastStore } from '@/store/use-toast';
import { ShopifyProduct } from '@/types/shopify';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WishlistButton({
  product,
  variant = 'card',
  className = '',
}: {
  product: ShopifyProduct;
  variant?: 'card' | 'block';
  className?: string;
}) {
  const { addItem, removeItem, isInWishlist, mounted } = useWishlistStore();
  const { addToast } = useToastStore();
  const [isConfirming, setIsConfirming] = useState(false);

  const isWished = mounted ? isInWishlist(product.handle) : false;

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Trigger instant micro-feedback
    setIsConfirming(true);
    setTimeout(() => setIsConfirming(false), 200);

    if (isWished) {
      removeItem(product.handle);
    } else {
      addItem(product);
      addToast('Pieza añadida a tu selección');
      // Notify header icon to trigger confirmation feedback
      window.dispatchEvent(new CustomEvent('wishlist-item-added'));
    }
  };

  const baseClasses = 'relative flex items-center justify-center transition-all duration-200 cursor-pointer group z-10 overflow-hidden';
  
  const variantClasses =
    variant === 'block'
      ? 'min-w-[54px] min-h-[54px] h-[54px] border border-white/5 bg-transparent hover:bg-white/5'
      : 'w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/10';

  return (
    <button
      onClick={toggle}
      className={cn(baseClasses, variantClasses, className)}
      aria-label={isWished ? 'Quitar de deseos' : 'Añadir a deseos'}
    >
      <Heart
        size={variant === 'card' ? 16 : 18}
        strokeWidth={isWished ? 2 : 1.5}
        className={cn(
          'transition-all duration-200 ease-out',
          isWished
            ? 'fill-luxury-gold/20 text-luxury-gold'
            : 'text-white',
          isConfirming ? 'scale-110' : 'scale-100'
        )}
      />
    </button>
  );
}
