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
      delayChildren: 0.2
    }
  }
};

const item: any = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export const HERO_BACKGROUND_IMAGE =
  'https://cdn.shopify.com/s/files/1/0733/2557/6367/files/hero.png?v=1779327710';

export function Hero({
  title = "Elegancia <br className=\"md:hidden\" /> Atemporal",
  subtitle = "Joyería de Autor",
  description = "Descubre nuestra selección exclusiva de diseño de autor, piezas únicas creadas para resaltar la elegancia y la identidad propia.",
  imageUrl = HERO_BACKGROUND_IMAGE,
  videoUrl
}: { 
  title?: string; 
  subtitle?: string; 
  description?: string; 
  imageUrl?: string;
  videoUrl?: string;
}) {
  return (
    <section className="relative w-full h-[calc(100dvh-5rem)] overflow-hidden bg-black">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {videoUrl ? (
          <video 
            src={videoUrl} 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <motion.div
            className="w-full h-full relative"
            {...breathingAnimationConfig}
          >
            <Image
              src={imageUrl}
              alt={subtitle}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        )}
        {/* Vignette & Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent pointer-events-none md:block hidden" />
        <div className="absolute inset-0 bg-black/40 pointer-events-none md:hidden block" />
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)] pointer-events-none" />
        {/* Cinematic Grain Native SVG Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02] pointer-events-none" 
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }}
        />
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 w-full h-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        
        {/* Typographical Block */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full max-w-xl mx-auto md:mx-0 flex flex-col items-center text-center md:items-start md:text-left"
        >
          {/* Ultra Mini Subtitle */}
          <motion.span variants={item} className="font-sans uppercase text-[9px] tracking-[0.6em] mb-4 text-brand-cream/80 font-medium ml-[0.6em]">
            {subtitle}
          </motion.span>
          
          {/* Garamond Serifs with breathing room */}
          <motion.h1 
            variants={item} 
            className="mt-4 text-5xl md:text-6xl lg:text-8xl font-serif text-brand-cream leading-[1.1] mb-8 font-light"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          
          {/* Relaxed Copy */}
          <motion.p variants={item} className="font-sans text-brand-cream/70 leading-relaxed mb-10 text-sm md:text-base font-light max-w-sm md:max-w-none">
            {description}
          </motion.p>
          
          {/* Serific Minimalist CTA */}
          <motion.div variants={item}>
            <Link 
              href="/collections/all" 
              className="inline-block font-serif text-lg tracking-wide text-brand-cream border-b border-white/40 pb-1 opacity-80 hover:opacity-100 hover:border-white transition-all duration-300"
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
