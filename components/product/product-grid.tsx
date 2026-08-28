"use client";

import { ShopifyProduct } from '@/types/shopify';
import { ProductCard } from './product-card';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item: any = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export function ProductGrid({ products }: { products: ShopifyProduct[] }) {
  return (
    <motion.section 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-[2px] sm:gap-1 w-full"
    >
      {products.map((product, idx) => (
        <motion.div key={product.id} variants={item}>
          <ProductCard product={product} priority={idx < 4} />
        </motion.div>
      ))}
    </motion.section>
  );
}
