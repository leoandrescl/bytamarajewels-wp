"use client";

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { ShopifyProduct } from '@/types/shopify';
import { SafeImage } from '../ui/safe-image';
import { motion, AnimatePresence } from 'framer-motion';

const ModelViewer = dynamic(() => import('./model-viewer'), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-neutral-900 animate-pulse rounded-sm" />
});

import { ProductImage } from './ProductImage';
import { ZoomModal } from './ZoomModal';

const galleryVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05
    }
  }
};

const galleryItemVariants: any = {
  hidden: { opacity: 0, scale: 0.98 },
  show: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.8, 
      ease: [0.33, 1, 0.68, 1] 
    }
  }
};

export function ProductImageGallery({ product }: { product: ShopifyProduct }) {
  // Find 3D model sources
  const model3d = product.media?.edges.find(e => e.node.sources)?.node.sources?.[0]?.url;
  const initialImages = product.images?.edges.map(e => e.node) || [];
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [show3d, setShow3d] = useState(!!model3d);
  const [isExpanded, setIsExpanded] = useState(false);

  const images = initialImages.length ? initialImages : [{ url: '', altText: product.title }];

  return (
    <motion.div 
      variants={galleryVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col md:flex-row gap-6 md:gap-8"
    >
      {/* Thumbnails */}
      { (images.length > 1 || model3d) && (
        <div className="order-2 md:order-1 flex md:flex-col gap-3 md:w-20 lg:w-24 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide">
          {model3d && (
            <motion.button
              variants={galleryItemVariants}
              onClick={() => setShow3d(true)}
              className={`relative flex-shrink-0 w-20 md:w-full aspect-square transition-all duration-300 cursor-pointer border-b-2 ${
                show3d ? 'border-luxury-gold opacity-100' : 'border-transparent opacity-40 hover:opacity-100'
              }`}
            >
              <div className="w-full h-full bg-black/50 border border-white/5 flex flex-col items-center justify-center space-y-1">
                <svg className="w-5 h-5 text-brand-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h16v16H4zM12 4v16" strokeLinecap="round" strokeWidth={1}/>
                </svg>
                <span className="text-[6px] uppercase tracking-widest">3D</span>
              </div>
            </motion.button>
          )}

          {images.map((img, idx) => (
            <motion.button
              key={idx}
              variants={galleryItemVariants}
              onClick={() => {
                setActiveIndex(idx);
                setShow3d(false);
              }}
              className={`relative flex-shrink-0 w-20 md:w-full aspect-[4/5] bg-[#f6f6f6] transition-all duration-300 cursor-pointer border-b-2 ${
                !show3d && activeIndex === idx ? 'border-luxury-gold opacity-100' : 'border-transparent opacity-40 hover:opacity-100'
              }`}
            >
              <SafeImage
                src={img.url}
                alt={img.altText || `Vista ${idx + 1}`}
                fill
                sizes="120px"
                className="object-contain"
              />
            </motion.button>
          ))}
        </div>
      )}

      {/* Main Viewport */}
      <motion.div 
        variants={galleryItemVariants}
        className="order-1 md:order-2 flex-1 relative bg-[#f6f6f6] overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {show3d && model3d ? (
            <motion.div
              key="3d"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full aspect-[4/5]"
            >
              <ModelViewer glbUrl={model3d} />
            </motion.div>
          ) : (
            <ProductImage 
              src={images[activeIndex].url}
              alt={images[activeIndex].altText || product.title}
              layoutId={`product-image-${activeIndex}`}
              onClick={() => setIsExpanded(true)}
              priority={activeIndex === 0}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Fullscreen Elite Zoom Modal */}
      <ZoomModal 
        isOpen={isExpanded}
        onClose={() => setIsExpanded(false)}
        images={images}
        initialIndex={activeIndex}
        productTitle={product.title}
      />
    </motion.div>
  );
}
