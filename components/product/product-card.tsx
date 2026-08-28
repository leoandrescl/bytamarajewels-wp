"use client";

import Link from 'next/link';
import { ShopifyProduct } from '@/types/shopify';
import { SafeImage } from '@/components/ui/safe-image';
import { formatPrice } from '@/lib/utils';
import { WishlistButton } from './wishlist-button';
import { ProductCardActions } from './product-card-actions';

export function ProductCard({ product, priority = false }: { product: ShopifyProduct, priority?: boolean }) {
  const PLACEHOLDER_URL = "https://placehold.co/600x900/0b0b0b/FFFFFF/png?text=By+Tamara";
  
  // Logical extraction of primary and secondary images
  const primaryImage = product.images?.edges[0]?.node?.url || product.featuredImage?.url || PLACEHOLDER_URL;
  // Look for a truly different second image in the collection
  const secondaryImageNode = product.images?.edges.find((e: any) => e.node.url !== primaryImage);
  const secondaryImage = secondaryImageNode?.node?.url || primaryImage;
  
  const imageAlt = product.images?.edges[0]?.node?.altText || product.featuredImage?.altText || product.title;
  const secondaryImageAlt = secondaryImageNode?.node?.altText || imageAlt;
  
  const price = product.priceRange.minVariantPrice;
  const isAvailable = product.availableForSale;

  const hasSecondary = secondaryImage !== primaryImage;

  return (
    <Link href={`/product/${product.handle}`} className="block group cursor-pointer" prefetch={true}>
      <div className="flex flex-col">
        {/* Aspect ratio container with overflow-hidden for contained zoom */}
        <div className="relative aspect-[2/3] overflow-hidden bg-transparent">
          
          {/* Availability Badge */}
          {!isAvailable && (
            <div className="absolute top-2 left-2 z-30 bg-deep-black/60 backdrop-blur-md px-3 py-1">
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-cream/80 font-serif italic">
                Agotado
              </span>
            </div>
          )}

          {/* Wishlist Button - Luxury proximity visibility */}
          <div className="absolute top-3 right-3 z-20 opacity-100 md:opacity-70 md:group-hover:opacity-100 transition-opacity duration-300">
            <WishlistButton product={product} />
          </div>
          
          {/* Image Stack Layer */}
          <div className="w-full h-full relative">
            {/* Primary Image: Standard view */}
            <SafeImage
              src={primaryImage}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={priority}
              className={`object-cover transition-all duration-700 ease-[0.16,1,0.3,1] group-hover:scale-110 ${hasSecondary ? 'group-hover:opacity-0' : ''}`}
            />
            
            {/* Secondary Image: Cross-fades in on hover */}
            {hasSecondary && (
              <SafeImage
                src={secondaryImage}
                alt={`${secondaryImageAlt} - Vista alterna`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover absolute inset-0 opacity-0 transition-all duration-700 ease-[0.16,1,0.3,1] group-hover:opacity-100 group-hover:scale-110"
              />
            )}
            
            {/* Quick Add Overlay */}
            <ProductCardActions product={product} />
          </div>
        </div>
        
        {/* Typography Stack */}
        <div className="flex flex-col items-start justify-start text-left pt-2 px-1 pb-1">
          {product.productType && (
            <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-500 font-sans mb-0.5">
              {product.productType}
            </span>
          )}
          <h3 className="text-[10px] md:text-xs font-sans tracking-wide uppercase text-neutral-400">{product.title}</h3>
          <p className="text-sm font-semibold text-neutral-100 mt-1">
            {formatPrice(price.amount)}
          </p>
        </div>
      </div>
    </Link>
  );
}
