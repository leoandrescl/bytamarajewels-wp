"use client";

import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import { breathingAnimationConfig } from '@/lib/animations';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "circOut",
    },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function DesignIdentity() {
  return (
    <section className="w-full bg-transparent overflow-hidden px-4 sm:px-6 lg:px-8 pt-32 md:pt-48 pb-16 md:pb-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
          
          {/* Left Column: Image with Breathing & Hover Zoom */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={imageVariants}
            className="relative aspect-[4/5] w-full overflow-hidden bg-black rounded-sm"
          >
            {/* Layer 1: Breathing Animation (Constant) */}
            <motion.div 
              className="w-full h-full relative"
              {...breathingAnimationConfig}
            >
              {/* Layer 2: Hover Zoom (Interactive) */}
              <motion.div
                className="w-full h-full relative"
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Exponential easing for luxury
              >
                <Image
                  src="/home/editorial-essence.webp"
                  alt="By Tamara Jewels - Diseño con Identidad"
                  fill
                  className="object-cover opacity-80"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={true}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="flex flex-col items-start text-left p-4 md:p-12 lg:p-20"
          >
            <motion.span 
              variants={itemVariants}
              className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-6"
            >
              La Esencia
            </motion.span>
            
            <motion.h2 
              variants={itemVariants}
              className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-8 text-brand-cream"
            >
              Diseño con <br /> Identidad Propia
            </motion.h2>

            <motion.p 
              variants={itemVariants}
              className="text-neutral-300 leading-relaxed text-base md:text-lg max-w-md mb-12"
            >
              En By Tamara Jewels, cada pieza cuenta una historia de dedicación y diseño. 
              Joyería de autor creada para quienes buscan piezas con alma y carácter propio.
            </motion.p>

            <motion.div variants={itemVariants}>
              <Link 
                href="/collections/all"
                className="inline-block border-b border-brand-cream/50 pb-2 text-sm uppercase tracking-widest hover:border-brand-cream hover:opacity-80 transition-all duration-300"
              >
                Descubrir la Colección
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
