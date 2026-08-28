"use client";

import { motion } from 'framer-motion';
import { ShopifyProduct } from '@/types/shopify';
import { useState } from 'react';
import { getAddToCartUrl } from '@/lib/woocommerce/checkout';
import { Breadcrumbs } from '../ui/breadcrumbs';
import { formatPrice, cn } from '@/lib/utils';
import { WishlistButton } from './wishlist-button';
import { ProductStock } from './product-stock';
import { ProductImageGallery } from './product-image-gallery';
import { ProductWhatsApp } from './product-whatsapp';
import { Button } from '../ui/button';
import { StickyAddToCart } from './sticky-add-to-cart';

const luxuryEase = [0.33, 1, 0.68, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.1
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 15 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: luxuryEase 
    }
  }
};

export function ProductView({ product }: { product: ShopifyProduct }) {
  const price = product.priceRange.minVariantPrice;
  const defaultVariantId = product.variants?.edges[0]?.node?.id;
  
  // Extract primary collection
  const primaryCollection = product.collections?.edges?.[0]?.node;

  const breadcrumbItems = [
    { label: 'Colecciones', href: '/collections/all' },
    ...(primaryCollection ? [{ label: primaryCollection.title, href: `/collections/${primaryCollection.handle}` }] : []),
    { label: product.title }
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24">
      {/* Strategic Top Breadcrumbs */}
      <motion.div 
        initial="hidden" 
        animate="show" 
        variants={itemVariants} 
        className="mb-6"
      >
        <Breadcrumbs items={breadcrumbItems} />
      </motion.div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        
        {/* Left Column: Media Gallery (3D + 2D) */}
        <div className="lg:col-span-7">
          <ProductImageGallery product={product} />
        </div>

        {/* Right Column: Sticky Product Info */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="lg:col-span-5 relative"
        >
          <div className="lg:sticky lg:top-32 flex flex-col space-y-6 md:space-y-10">
            
            {/* 2. Category & Title */}
            <motion.div variants={itemVariants} className="space-y-2">
              {product.productType && (
                <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-sans block">
                  {product.productType}
                </span>
              )}
              <h1 className="text-2xl md:text-3xl font-serif text-brand-cream font-medium leading-tight tracking-tight mb-2">
                {product.title}
              </h1>
            </motion.div>

            {/* 3. Price */}
            <motion.div variants={itemVariants}>
              <p className="text-lg font-sans tracking-[0.3em] text-neutral-400">
                {formatPrice(price.amount)}
              </p>
            </motion.div>

            {/* 4. Description & Stock Unit */}
            <motion.div variants={itemVariants}>
              <div className="prose prose-invert prose-p:text-neutral-400 prose-p:font-light prose-p:leading-relaxed prose-p:text-base max-w-none border-t border-white/5 pt-8"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
              <div className="mt-4 md:mt-8">
                <ProductStock totalInventory={product.totalInventory} />
              </div>
            </motion.div>

            {/* 5. CTA Block (One atomic unit) */}
            <motion.div variants={itemVariants} className="pt-4 md:pt-8 flex flex-col space-y-3 md:space-y-4">
              <div className="flex items-stretch space-x-4">
                <div id="primary-add-to-cart" className="flex-1">
                  <AddToCartButton variantId={defaultVariantId} available={product.availableForSale} />
                </div>
                <div className="flex-shrink-0">
                  <WishlistButton 
                    product={product}
                    variant="block" 
                    className="h-full px-6 border border-white/5 bg-transparent hover:bg-white/5 transition-colors"
                  />
                </div>
              </div>
              
              {/* Contextual WhatsApp Concierge */}
              <ProductWhatsApp productTitle={product.title} />
            </motion.div>

          </div>
        </motion.div>
      </div>

      {/* Sticky mobile CTA — appears when primary button leaves viewport */}
      <StickyAddToCart
        productTitle={product.title}
        priceAmount={price.amount}
        variantId={defaultVariantId}
        available={product.availableForSale}
        observeTargetId="primary-add-to-cart"
      />
    </div>
  );
}

function AddToCartButton({ variantId, available = true }: { variantId: string | undefined, available?: boolean }) {
  const [isPending, setIsPending] = useState(false);

  const handleAdd = () => {
    if (!variantId) return;
    setIsPending(true);
    window.location.href = getAddToCartUrl(variantId);
  };

  return (
    <Button
      onClick={handleAdd}
      variant="primary"
      isLoading={isPending}
      disabled={!variantId || !available}
    >
      {!available ? "Agotado" : "Añadir a la selección"}
    </Button>
  );
}
