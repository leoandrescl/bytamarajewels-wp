"use client";

import { motion } from 'framer-motion';
import { MapPin, Truck, Gift } from 'lucide-react';

const pillars = [
  {
    icon: Gift,
    title: "Regalo Incluido",
    description: "Recibe un detalle exclusivo en todas tus compras."
  },
  {
    icon: MapPin,
    title: "Retiro en Santiago",
    description: "Punto de entrega en zona céntrica de la capital."
  },
  {
    icon: Truck,
    title: "Envío Gratis",
    description: "Sin costo de despacho por compras sobre $100.000."
  }
];

export function BrandPillars() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.33, 1, 0.68, 1] as const
      }
    }
  };

  return (
    <section className="w-full bg-black py-16 md:py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              variants={itemVariants}
              className={`flex flex-col items-center text-center px-8 space-y-5 ${index !== pillars.length - 1 ? 'md:border-r md:border-white/5' : ''
                }`}
            >
              <div className="text-luxury-gold mb-2">
                <pillar.icon strokeWidth={1} size={28} />
              </div>

              <h3 className="font-sans text-[10px] tracking-[0.3em] uppercase text-brand-cream/90">
                {pillar.title}
              </h3>

              <p className="font-serif italic text-sm text-brand-cream/50 leading-relaxed max-w-[240px]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
