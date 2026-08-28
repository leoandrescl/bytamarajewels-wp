"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from './cart-context';
import { formatPrice } from '@/lib/utils';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

const FREE_SHIPPING_THRESHOLD = 100000;
const SHIPPING_FLAT_RATE = 4900; // Tarifa plana nacional cuando no hay envío gratis

export function ShippingProgress() {
  const { cart } = useCart();

  const totalPrice = cart ? parseFloat(cart.cost.totalAmount.amount) : 0;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);
  const progressPercentage = Math.min(100, (totalPrice / FREE_SHIPPING_THRESHOLD) * 100);
  const isComplete = totalPrice >= FREE_SHIPPING_THRESHOLD;

  return (
    <div className="py-6 px-1 border-b border-white/5 space-y-3">
      {/* Header row */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] uppercase font-sans">
        <AnimatePresence mode="wait">
          {isComplete ? (
            <motion.span
              key="complete"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.3 }}
              className="text-luxury-gold flex items-center gap-1.5"
            >
              <CheckCircle size={12} strokeWidth={1.5} />
              ¡Envío Gratis a Todo Chile Activado!
            </motion.span>
          ) : (
            <motion.span
              key="progress"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.3 }}
              className="text-neutral-400"
            >
              Progreso de Envío
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!isComplete && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-neutral-500"
            >
              Faltan {formatPrice(remaining)}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Progress bar */}
      <div className="relative h-[2px] w-full bg-neutral-800 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute top-0 left-0 h-full"
          style={{ backgroundColor: '#D4AF37' }}
        />
      </div>

      {/* Description */}
      <AnimatePresence mode="wait">
        {isComplete ? (
          <motion.p
            key="success-msg"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-[11px] tracking-wider text-luxury-gold/70 italic font-serif"
          >
            ¡Tu pedido tiene envío GRATIS a todo Chile!
          </motion.p>
        ) : (
          <motion.p
            key="remaining-msg"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="text-[12px] tracking-wider text-neutral-500 font-serif"
          >
            Agrega {formatPrice(remaining)} más para envío gratis a todo Chile (tarifa actual: {formatPrice(SHIPPING_FLAT_RATE)}).
          </motion.p>
        )}
      </AnimatePresence>

      {/* Shipping policy link */}
      <Link
        href="/pages/envios-y-devoluciones"
        className="inline-block text-[10px] tracking-[0.2em] uppercase text-neutral-600 hover:text-luxury-gold transition-colors duration-300 border-b border-neutral-700/50 hover:border-luxury-gold/50 pb-px"
      >
        Ver política de envíos
      </Link>
    </div>
  );
}
