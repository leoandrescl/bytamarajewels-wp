"use client";

import { motion } from 'framer-motion';

export function Marquee({ texts = ["By Tamara Jewels", "Elegancia Atemporal", "Lujo Redefinido"] }: { texts?: string[] }) {
  if (!texts || texts.length === 0) return null;
  const mergedText = texts.join(' • ') + ' • ';
  
  return (
    <section className="w-full bg-luxury-gold text-deep-black overflow-hidden py-5 border-y border-luxury-gold/50">
      <div className="flex whitespace-nowrap overflow-hidden relative w-full">
        {/* Usamos translateX porcentuales infinitos para una suavidad total */}
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          className="flex whitespace-nowrap min-w-full"
        >
          {/* Se renderizan copias suficientes para rellenar la pantalla y simular scroll infinito */}
          {[...Array(6)].map((_, i) => (
             <span key={i} className="font-serif text-sm uppercase tracking-[0.5em] px-8 font-semibold">
               {mergedText}
             </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
