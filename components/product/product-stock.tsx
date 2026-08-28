"use client";

import { motion } from 'framer-motion';

export function ProductStock({ totalInventory }: { totalInventory: number }) {
  if (totalInventory > 5) return null;
  if (totalInventory <= 0) return null;

  const label = totalInventory === 1 
    ? "Pieza única de autor" 
    : `Edición limitada: Solo ${totalInventory} unidades disponibles`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex items-center space-x-3 py-6 border-t border-white/5"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-pulse" />
      <span className="text-[9px] uppercase tracking-[0.4em] font-sans font-medium text-luxury-gold/80">
        {label}
      </span>
    </motion.div>
  );
}
