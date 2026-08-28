"use client";

import { motion, useMotionValue, useTransform, useSpring, useMotionTemplate } from 'framer-motion';
import { useState, useRef } from 'react';
import { SafeImage } from '../ui/safe-image';

interface ProductImageProps {
  src: string;
  alt: string;
  layoutId?: string;
  onClick?: () => void;
  priority?: boolean;
}

export function ProductImage({ src, alt, layoutId, onClick, priority }: ProductImageProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);
  
  // 1. Motion Values for ultra-smooth 60fps tracking (0 to 1 range)
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  
  // 2. High-performance springs for luxury "liquid" movement
  const springX = useSpring(rawX, { stiffness: 150, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 150, damping: 22 });
  
  // 3. Dynamic Transform Origin (Mathematical perfection for reaching corners)
  // Converting 0-1 to 0%-100% strings for the origin
  const originX = useTransform(springX, (v) => `${v * 100}%`);
  const originY = useTransform(springY, (v) => `${v * 100}%`);
  const transformOrigin = useMotionTemplate`${originX} ${originY}`;

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      rectRef.current = { 
        left: rect.left, 
        top: rect.top, 
        width: rect.width, 
        height: rect.height 
      };
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rectRef.current) return;
    const { left, top, width, height } = rectRef.current;
    
    // Set 0-1 values. Springs handle the interpolation.
    // Clamp values to exactly 0-1 to reach extreme edges
    const posX = Math.max(0, Math.min(1, (e.clientX - left) / width));
    const posY = Math.max(0, Math.min(1, (e.clientY - top) / height));
    
    rawX.set(posX);
    rawY.set(posY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smoothly return to center to maintain luxury feel
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden cursor-zoom-in group bg-transparent"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {/* 
          Main Image Container 
          We use layoutId for the entry/exit shared animation.
      */}
      <motion.div
        layoutId={layoutId}
        className="w-full relative"
      >
        <motion.div
          animate={{ scale: isHovered ? 2 : 1 }}
          style={{ transformOrigin }}
          transition={{ 
            scale: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
          }}
          className="relative w-full aspect-[4/5] overflow-hidden"
        >
          <SafeImage
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-contain"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
