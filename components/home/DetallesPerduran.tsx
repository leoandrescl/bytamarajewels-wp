"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { breathingAnimationConfig } from '@/lib/animations';

export function DetallesPerduran() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.33, 1, 0.68, 1] as const
      }
    }
  };

  return (
    <section className="w-full overflow-hidden px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-black">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 h-full md:h-[700px]"
        >
          {/* Main Craftsmanship Story (Left) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-7 relative group overflow-hidden bg-neutral-900 rounded-sm aspect-square md:aspect-auto"
          >
            {/* Layer 1: Breathing */}
            <motion.div
              className="w-full h-full relative"
              {...breathingAnimationConfig}
            >
              {/* Layer 2: Hover Zoom */}
              <motion.div
                className="w-full h-full relative"
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src="https://cdn.shopify.com/s/files/1/0801/5799/9317/files/mix.jpg?v=1775460237"
                  alt="Artesanía Joyera"
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
            <div className="absolute bottom-10 left-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
              <span className="text-[10px] tracking-[0.4em] uppercase text-brand-cream/60">
                Cristales & Baño de Oro
              </span>
            </div>
          </motion.div>

          {/* Right Column (Packaging & Editorial) */}
          <div className="md:col-span-5 grid grid-cols-1 gap-4 lg:gap-6">
            {/* Minimalist Packaging (Top Right) */}
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden bg-neutral-900 rounded-sm aspect-[4/5] md:aspect-auto group"
            >
              {/* Layer 1: Breathing */}
              <motion.div
                className="w-full h-full relative"
                {...breathingAnimationConfig}
              >
                {/* Layer 2: Hover Zoom */}
                <motion.div
                  className="w-full h-full relative"
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src="/images/home/packaging.png"
                    alt="Packaging de Lujo"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
              <div className="absolute inset-0 border border-white/5 pointer-events-none" />
            </motion.div>

            {/* Editorial Block (Bottom Right) */}
            <motion.div
              variants={itemVariants}
              className="bg-[#050505] p-8 lg:p-12 flex flex-col justify-center items-center text-center space-y-6 border border-white/5 rounded-sm"
            >
              <h3 className="font-serif italic text-2xl lg:text-3xl text-luxury-gold leading-tight">
                Detalles que Perduran
              </h3>
              <div className="w-8 h-[1px] bg-luxury-gold/30" />
              <p className="font-sans text-[11px] lg:text-[12px] uppercase tracking-[0.3em] leading-relaxed text-brand-cream/60 max-w-[280px]">
                Cada pieza es una declaración de principios. Artesanía de autor en cada eslabón.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
