"use client";

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { SafeImage } from '@/components/ui/safe-image';
import { formatPrice, cn } from '@/lib/utils';
import { useCart } from './cart-context';
import { updateCartQuantity, removeFromCart } from '@/lib/shopify/cart-actions';
import { motion, AnimatePresence } from 'framer-motion';

export function CartItem({ item }: { item: any }) {
  const { setCart, closeCart } = useCart();
  const [isUpdating, setIsUpdating] = useState(false);
  const [localQuantity, setLocalQuantity] = useState(item.quantity);
  
  const productHandle = item.merchandise.product.handle;

  // Debounced update function
  const debouncedUpdate = useCallback(
    async (newQuantity: number) => {
      setIsUpdating(true);
      try {
        if (newQuantity <= 0) {
          const updatedCart = await removeFromCart([item.id]);
          if (updatedCart) setCart(updatedCart);
        } else {
          const updatedCart = await updateCartQuantity(item.id, newQuantity);
          if (updatedCart) setCart(updatedCart);
        }
      } catch (error) {
        console.error('Update failed:', error);
        setLocalQuantity(item.quantity); // Revert on error
      } finally {
        setIsUpdating(false);
      }
    },
    [item.id, item.quantity, setCart]
  );

  // Effect to sync and debounce
  useEffect(() => {
    if (localQuantity !== item.quantity) {
      const timer = setTimeout(() => {
        debouncedUpdate(localQuantity);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [localQuantity, item.quantity, debouncedUpdate]);

  const handleIncrease = () => {
    setLocalQuantity((prev: number) => prev + 1);
  };

  const handleDecrease = () => {
    if (localQuantity > 0) {
      setLocalQuantity((prev: number) => prev - 1);
    }
  };

  // Optimistic Subtotal
  const unitPrice = parseFloat(item.cost.totalAmount.amount) / item.quantity;
  const optimisticTotal = (unitPrice * localQuantity).toString();

  return (
    <div className="flex space-x-4 border-b border-white/5 pb-6 group last:border-0">
      <Link 
        href={`/product/${productHandle}`} 
        onClick={closeCart}
        className="relative aspect-square w-20 bg-black/30 flex-shrink-0 cursor-pointer overflow-hidden border border-white/5"
      >
        <SafeImage
          src={item.merchandise.product.featuredImage?.url}
          alt={item.merchandise.product.title}
          fill
          sizes="80px"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      <div className="flex-1 flex flex-col justify-between">
        <div className="relative">
          <Link 
            href={`/product/${productHandle}`} 
            onClick={closeCart}
            className="block cursor-pointer group-hover:text-luxury-gold transition-colors pr-6"
          >
            <h3 className="text-brand-cream font-serif text-lg leading-tight truncate">
              {item.merchandise.product.title}
            </h3>
            <p className="text-neutral-500 text-[9px] uppercase tracking-[0.2em] mt-1 font-sans">
              {item.merchandise.title !== 'Default Title' ? item.merchandise.title : 'Pieza Única'}
            </p>
          </Link>
          
          <button
            onClick={async () => {
              setIsUpdating(true);
              const updatedCart = await removeFromCart([item.id]);
              if (updatedCart) setCart(updatedCart);
              setIsUpdating(false);
            }}
            className="absolute -top-1 -right-1 text-neutral-600 hover:text-red-400 p-1 cursor-pointer transition-colors"
          >
            <Trash2 size={14} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex justify-between items-end mt-4">
          {/* Active Quantity Control */}
          <div className="flex items-center space-x-1 border border-white/10 p-0.5">
            <button
              onClick={handleDecrease}
              disabled={isUpdating}
              className="w-8 h-8 flex items-center justify-center text-neutral-500 hover:text-brand-cream hover:bg-white/5 transition-all disabled:opacity-30 cursor-pointer"
            >
              <AnimatePresence mode="wait">
                {localQuantity <= 1 ? (
                  <motion.div
                    key="trash"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <Trash2 size={12} className="text-red-900/50" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="minus"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Minus size={12} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
            
            <span className="w-8 text-center text-[10px] tracking-widest text-brand-cream font-medium">
              {localQuantity}
            </span>

            <button
              onClick={handleIncrease}
              disabled={isUpdating}
              className="w-8 h-8 flex items-center justify-center text-neutral-500 hover:text-brand-cream hover:bg-white/5 transition-all disabled:opacity-30 cursor-pointer"
            >
              <Plus size={12} />
            </button>
          </div>

          <div className={cn(
            "flex flex-col items-end transition-opacity duration-300",
            isUpdating ? "opacity-40" : "opacity-100"
          )}>
            <span className="text-luxury-gold text-xs font-light tracking-wider">
              {formatPrice(optimisticTotal)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
