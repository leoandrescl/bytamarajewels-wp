"use client";

import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MousePointer2, TouchpadOff } from 'lucide-react';
import { useEffect, useState, useRef, useCallback } from 'react';
import { SafeImage } from '../ui/safe-image';
import { useCart } from '../cart/cart-context';
import { ShoppingBag } from 'lucide-react';

interface ZoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: { url: string; altText?: string | null }[];
  initialIndex: number;
  productTitle: string;
}

export function ZoomModal({ isOpen, onClose, images, initialIndex, productTitle }: ZoomModalProps) {
  const { openCart } = useCart();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showGuide, setShowGuide] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Scale with Spring for "Luxury Weight"
  const rawScale = useMotionValue(1);
  const scale = useSpring(rawScale, { stiffness: 120, damping: 20 });
  
  // 2. Dynamic Origin (X, Y)
  const originX = useMotionValue(0.5);
  const originY = useMotionValue(0.5);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      document.body.style.overflow = 'hidden';
      rawScale.set(1);
      originX.set(0.5);
      originY.set(0.5);
      
      // Device/Pointer Detection
      setIsPointerFine(window.matchMedia('(pointer: fine)').matches);
      
      // Delayed Guide
      const timer = setTimeout(() => setShowGuide(true), 800);
      
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      
      return () => { 
        clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = 'auto';
      setShowGuide(false);
    }
  }, [isOpen, initialIndex, rawScale, originX, originY]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.stopPropagation();
    setShowGuide(false);

    const delta = -e.deltaY;
    const factor = 0.005;
    const newScale = Math.min(4, Math.max(1, rawScale.get() + delta * factor));
    
    // Update origin to where the mouse is
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      originX.set((e.clientX - rect.left) / rect.width);
      originY.set((e.clientY - rect.top) / rect.height);
    }
    
    rawScale.set(newScale);
  }, [rawScale, originX, originY]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    rawScale.set(1);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    rawScale.set(1);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const getHighResUrl = (url: string) => {
    if (!url) return '';
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}width=2048`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 backdrop-blur-3xl cursor-zoom-out select-none"
          onWheel={handleWheel}
          ref={containerRef}
          onClick={onClose}
        >
          {/* Smart Zoom Guide */}
          <AnimatePresence>
            {showGuide && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute top-24 left-1/2 -translate-x-1/2 z-[120] flex items-center space-x-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full backdrop-blur-md pointer-events-none"
              >
                {isPointerFine ? (
                  <MousePointer2 size={14} className="text-luxury-gold animate-pulse" />
                ) : (
                  <TouchpadOff size={14} className="text-luxury-gold animate-pulse" />
                )}
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-cream/80">
                  {isPointerFine ? "Gira la rueda para ampliar detalles" : "Pellizca para ver de cerca"}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Luxury Close - Ghost Style */}
          <button
            onClick={onClose}
            className="absolute top-8 right-8 z-[130] p-4 text-white/30 hover:text-white transition-all duration-500 cursor-pointer group"
          >
            <X size={32} strokeWidth={1} className="group-hover:rotate-90 transition-transform duration-500" />
          </button>

          {/* Navigation Arrows - Ghost Style */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-[120] p-6 text-white/10 hover:text-luxury-gold transition-all duration-500 cursor-pointer group"
              >
                <ChevronLeft size={48} strokeWidth={0.5} className="group-hover:-translate-x-2 transition-transform duration-500" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-[120] p-6 text-white/10 hover:text-luxury-gold transition-all duration-500 cursor-pointer group"
              >
                <ChevronRight size={48} strokeWidth={0.5} className="group-hover:translate-x-2 transition-transform duration-500" />
              </button>
            </>
          )}

          {/* Bridge to Cart Selection */}
          <div className="absolute bottom-12 right-12 z-[130] pointer-events-auto">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
                setTimeout(openCart, 300);
              }}
              className="flex items-center space-x-3 px-6 py-3 bg-luxury-gold text-deep-black hover:bg-white transition-all duration-500 group cursor-pointer shadow-2xl"
            >
              <ShoppingBag size={16} strokeWidth={1.5} />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Ver Selección</span>
            </button>
          </div>

          {/* Main Inspection Stage */}
          <div className="relative w-full h-full flex items-center justify-center p-8 md:p-24 overflow-hidden pointer-events-none">
            <motion.div
              layoutId={`product-image-${currentIndex}`}
              style={{
                scale,
                originX,
                originY,
              }}
              className="relative w-full h-full max-w-7xl max-h-[85vh]"
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <SafeImage
                src={getHighResUrl(images[currentIndex].url)}
                alt={images[currentIndex].altText || productTitle}
                fill
                priority
                className="object-contain"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
