"use client";

import { ShopifyPage } from '@/types/shopify';
import { motion } from 'framer-motion';

export function PageRenderer({ page }: { page: ShopifyPage }) {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-3xl mx-auto px-4 py-24 sm:py-32"
    >
      <header className="mb-16 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-brand-cream mb-4">
          {page.title}
        </h1>
        <div className="w-12 h-px bg-luxury-gold mx-auto opacity-50" />
      </header>

      <div 
        className="prose prose-neutral prose-invert max-w-none 
          prose-headings:font-serif prose-headings:tracking-tight 
          prose-p:font-sans prose-p:text-brand-cream/80 prose-p:leading-relaxed prose-p:text-sm sm:prose-p:text-base
          prose-a:text-luxury-gold prose-a:no-underline hover:prose-a:underline
          prose-strong:text-brand-cream prose-strong:font-bold
          prose-li:text-brand-cream/70 prose-li:font-sans prose-li:text-sm"
        dangerouslySetInnerHTML={{ __html: page.body }}
      />
    </motion.article>
  );
}
