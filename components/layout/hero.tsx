"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { breathingAnimationConfig } from '@/lib/animations';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const item: any = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const HERO_BACKGROUND_IMAGE = '/home/hero-lava-gold.png';

function GoldLavaOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      <div className="hero-lava-glow absolute -inset-[20%] opacity-40" />
      <div className="hero-lava-vein absolute inset-0 opacity-[0.35] mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent" />
    </div>
  );
}

export function Hero({
  title = 'Elegancia <br className="md:hidden" /> Atemporal',
  subtitle = 'Joyería de Autor',
  description = 'Descubre nuestra selección exclusiva de diseño de autor, piezas únicas creadas para resaltar la elegancia y la identidad propia.',
  imageUrl = HERO_BACKGROUND_IMAGE,
  videoUrl,
}: {
  title?: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  videoUrl?: string;
}) {
  return (
    <section className="relative w-full h-[calc(100dvh-5rem)] min-h-[520px] overflow-hidden bg-black">
      <div className="absolute inset-0 z-0 overflow-hidden">
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <motion.div className="relative h-full w-full" {...breathingAnimationConfig}>
            <Image
              src={imageUrl}
              alt="Roca negra con detalles de oro fundido"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center scale-105"
            />
          </motion.div>
        )}

        <GoldLavaOverlay />

        <div className="absolute inset-0 shadow-[inset_0_0_180px_rgba(0,0,0,0.95)] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] items-center px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto flex w-full max-w-xl flex-col items-center text-center md:mx-0 md:items-start md:text-left"
        >
          <motion.span
            variants={item}
            className="mb-4 ml-[0.6em] font-sans text-[9px] font-medium uppercase tracking-[0.6em] text-luxury-gold/90"
          >
            {subtitle}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-4 mb-8 font-serif text-5xl font-light leading-[1.1] text-brand-cream md:text-6xl lg:text-8xl"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          <motion.p
            variants={item}
            className="mb-10 max-w-sm font-sans text-sm font-light leading-relaxed text-brand-cream/70 md:max-w-md md:text-base"
          >
            {description}
          </motion.p>

          <motion.div variants={item}>
            <Link
              href="/collections/all"
              className="inline-block border-b border-luxury-gold/50 pb-1 font-serif text-lg tracking-wide text-brand-cream opacity-90 transition-all duration-300 hover:border-luxury-gold hover:opacity-100"
              prefetch={true}
            >
              Descubrir Colección
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
