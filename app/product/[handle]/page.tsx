import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProduct, getProducts } from '@/lib/shopify';
import { ProductView } from '@/components/product/product-view';

interface Props {
  params: Promise<{ handle: string }>;
}

// Metadata Dinámica (SEO)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.handle);

  if (!product) {
    return { title: 'Pieza No Encontrada' };
  }

  const { url, width, height, altText } = product.featuredImage || {};
  const seoTitle = product.seo?.title || `${product.title} | Pieza de Autor | By Tamara Jewels`;
  const seoDescription = product.seo?.description || `Descubre el concepto de diseño detrás de ${product.title}, una pieza de autor exclusiva de nuestra colección. Elegancia con identidad propia.`;

  return {
    title: seoTitle,
    description: seoDescription,
    openGraph: {
      type: 'article',
      title: seoTitle,
      description: seoDescription,
      images: url ? [
        {
          url,
          width: width || 1200,
          height: height || 630,
          alt: altText || product.title,
        }
      ] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: url ? [url] : [],
    }
  };
}

import { ProductStructuredData } from '@/components/product/product-structured-data';
import { RelatedProducts } from '@/components/product/related-products';

export default async function ProductPage({ params }: Props) {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.handle);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-deep-black pb-24">
      <ProductStructuredData product={product} />
      <ProductView product={product} />
      
      {/* Cross-Sell Recommendations */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <RelatedProducts productId={product.id} />
      </div>
    </main>
  );
}
