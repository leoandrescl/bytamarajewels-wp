"use client";

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'whatsapp';
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  children,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  onClick,
  className,
  type = 'button'
}: ButtonProps) {
  
  const baseStyles = "w-full h-[54px] uppercase tracking-[0.25em] text-[11px] transition-all duration-500 ease-out flex items-center justify-center relative cursor-pointer overflow-hidden";
  
  const variants = {
    primary: "bg-[#D4AF37] text-deep-black font-bold hover:bg-white hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]",
    ghost: "bg-transparent border border-white/10 text-white font-medium hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/[0.02] text-neutral-300 hover:text-white",
    whatsapp: "bg-transparent border border-[#D4AF37]/60 text-[#D4AF37] font-medium hover:border-[#D4AF37] hover:bg-[#D4AF37]/[0.06] hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]"
  };

  const isDisabled = disabled || isLoading;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={cn(
        baseStyles,
        variants[variant],
        isDisabled && "opacity-50 grayscale cursor-not-allowed",
        className
      )}
    >
      {isLoading ? (
        <span className="flex items-center space-x-2">
          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Procesando...</span>
        </span>
      ) : (
        children
      )}

      {/* Brillo Sutil en Hover para Ghost */}
      {variant === 'ghost' && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
        </div>
      )}
    </motion.button>
  );
}
