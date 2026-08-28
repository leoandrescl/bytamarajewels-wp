import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPage, getPages } from '@/lib/shopify';
import { PageRenderer } from '@/components/layout/page-renderer';

interface Props {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const page = await getPage(resolvedParams.handle);

  if (!page) {
    return { title: 'Página no encontrada' };
  }

  const baseTitle = page.seo?.title || page.title;
  const seoTitle = baseTitle.includes('By Tamara Jewels') ? baseTitle : `${baseTitle} | By Tamara Jewels`;
  const seoDescription = page.seo?.description || `Descubre más sobre ${page.title} en By Tamara Jewels, joyería de autor con identidad propia.`;

  return {
    title: seoTitle,
    description: seoDescription,
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: 'article',
    },
    twitter: {
      card: 'summary',
      title: seoTitle,
      description: seoDescription,
    }
  };
}

export default async function DynamicPage({ params }: Props) {
  const resolvedParams = await params;
  const page = await getPage(resolvedParams.handle);

  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-deep-black pt-20">
      <PageRenderer page={page} />
    </main>
  );
}
