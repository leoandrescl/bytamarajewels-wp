"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../cart/cart-context';
import { useState, useEffect } from 'react';
import { SearchModal } from './search-modal';
import { useWishlistStore } from '@/store/use-wishlist';
import { ShopData } from '@/lib/shopify';
import { Heart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar({ shop }: { shop?: ShopData }) {
  const { cart, openCart } = useCart();
  const { items: wishlistItems } = useWishlistStore();
  const [navbarMounted, setNavbarMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const itemCount = cart?.totalQuantity || 0;
  const wishlishCount = wishlistItems.length;
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    setNavbarMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);

    // Listen for wishlist add events to trigger 800ms confirmation feedback
    const handleWishlistAdd = () => {
      setIsConfirming(true);
      setTimeout(() => setIsConfirming(false), 800);
    };
    window.addEventListener('wishlist-item-added', handleWishlistAdd);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wishlist-item-added', handleWishlistAdd);
    };
  }, []);

  const logo = shop?.brand?.logo?.image;

  return (
    <>
      <nav 
        className={`sticky top-0 z-50 w-full transition-all duration-500 ease-in-out ${
          scrolled ? 'bg-black border-b border-white/10' : 'bg-black border-b border-transparent'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex items-center justify-between transition-all duration-500">
          
          {/* Left: Search */}
          <div className="flex-1 flex justify-start">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-brand-cream hover:opacity-60 transition-opacity text-[10px] tracking-[0.2em] uppercase flex items-center space-x-2 cursor-pointer"
            >
              <svg className="w-4 h-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <span className="hidden sm:inline-block">Buscar</span>
            </button>
          </div>
          
          {/* Center: Logo */}
          <div className="flex justify-center flex-1">
            <Link href="/" className="hover:opacity-60 transition-opacity cursor-pointer group">
              <div className="relative h-[94px] sm:h-[110px] w-[236px] sm:w-[304px]">
                <Image
                  src="/images/logo-bytamarajewels.png"
                  alt="By Tamara Jewels"
                  fill
                  className="object-contain scale-110"
                  priority
                  sizes="(max-width: 640px) 236px, 304px"
                />
              </div>
            </Link>
          </div>
          
          {/* Right: Actions */}
          <div className="flex-1 flex justify-end items-center gap-x-4 sm:gap-x-6">

            {/* Wishlist — text label on desktop, Heart icon + badge on mobile */}
            <Link
              href="/wishlist"
              className="flex items-center gap-1.5 text-brand-cream hover:opacity-60 transition-opacity cursor-pointer"
              aria-label="Lista de deseos"
            >
              {/* Mobile: icon + badge */}
              <span className="relative sm:hidden">
                <Heart
                  size={20}
                  strokeWidth={isConfirming ? 2 : 1.5}
                  className={[
                    'transition-all duration-300 ease-out',
                    isConfirming
                      ? 'text-luxury-gold scale-105'
                      : 'text-brand-cream',
                  ].join(' ')}
                />
                <AnimatePresence>
                  {navbarMounted && wishlishCount > 0 && (
                    <motion.span
                      key="dot"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                      className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-luxury-gold"
                    />
                  )}
                </AnimatePresence>
              </span>

              {/* Desktop: text label */}
              <span className="hidden sm:flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase">
                Deseos
                {navbarMounted && wishlishCount > 0 && (
                  <span className="text-[10px] tracking-widest">({wishlishCount})</span>
                )}
              </span>
            </Link>

            {/* Cart */}
            <button
              onClick={openCart}
              className="flex items-center gap-1.5 text-brand-cream hover:opacity-60 transition-opacity cursor-pointer"
              aria-label="Ver carrito"
            >
              {/* Mobile: bag icon */}
              <span className="relative sm:hidden">
                <ShoppingBag size={20} strokeWidth={1.5} />
                <AnimatePresence>
                  {navbarMounted && itemCount > 0 && (
                    <motion.span
                      key="cart-dot"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                      className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-luxury-gold"
                    />
                  )}
                </AnimatePresence>
              </span>

              {/* Desktop: text label */}
              <span className="hidden sm:flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase">
                Mi Selección
                {navbarMounted && (
                  <span className="text-[10px] tracking-widest">({itemCount})</span>
                )}
              </span>
            </button>
          </div>
          
        </div>
      </nav>
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
