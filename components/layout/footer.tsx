"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShopData } from '@/lib/shopify';
import { ShopifyCollection } from '@/types/shopify';
import dynamic from 'next/dynamic';

const NewsletterForm = dynamic(() => import('../footer/NewsletterForm').then(mod => mod.NewsletterForm), {
  ssr: false,
  loading: () => <div className="h-20 animate-pulse bg-white/5 rounded-sm" />
});

export function Footer({ shop, collections = [] }: { shop?: ShopData; collections?: ShopifyCollection[] }) {
  const logo = shop?.brand?.logo?.image;

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-deep-black text-brand-cream border-t border-white/5"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">

          {/* Col 1: Brand Ethos */}
          <div className="flex flex-col space-y-6">
            <Link href="/" className="hover:opacity-60 transition-opacity w-fit block mb-6 md:ml-0">
              <div className="relative h-[94px] sm:h-[110px] w-[236px] sm:w-[304px]">
                <Image
                  src="/images/logo-bytamarajewels.png"
                  alt="By Tamara Jewels"
                  fill
                  className="object-contain object-left scale-110 origin-left"
                  priority
                  sizes="(max-width: 640px) 236px, 304px"
                />
              </div>
            </Link>
            <p className="font-sans text-[11px] leading-relaxed text-brand-cream/50 max-w-xs uppercase tracking-widest">
              Piezas únicas de autor creadas a mano. Exclusividad y diseño en cada joya, honrando la identidad propia a través de diseños exclusivos de alta gama.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="flex flex-col space-y-6">
            <h4 className="font-serif text-[10px] uppercase tracking-[0.3em] text-brand-cream/40">Selecciones</h4>
            <ul className="flex flex-col space-y-3">
              <li>
                <Link
                  href="/collections/all"
                  className="font-sans text-[11px] tracking-widest uppercase hover:text-luxury-gold transition-colors text-brand-cream/80"
                >
                  Colección Completa
                </Link>
              </li>
              {collections.map((col) => (
                <li key={col.handle}>
                  <Link
                    href={`/collections/${col.handle}`}
                    className="font-sans text-[11px] tracking-widest uppercase hover:text-luxury-gold transition-colors text-brand-cream/80"
                  >
                    {col.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Client Info */}
          <div className="flex flex-col space-y-6">
            <h4 className="font-serif text-[10px] uppercase tracking-[0.3em] text-brand-cream/40">Atención</h4>
            <ul className="flex flex-col space-y-3">
              {[
                { name: 'Contacto', href: '/pages/contacto' },
                { name: 'Guía de Tallas', href: '/pages/guia-de-tallas' },
                { name: 'Cuidado de Joyas', href: '/pages/cuidado-de-joyas' },
                { name: 'Envíos & Devoluciones', href: '/pages/envios-y-devoluciones' },
                { name: 'Términos & Condiciones', href: '/pages/terminos-y-condiciones' }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-sans text-[11px] tracking-widest uppercase hover:text-luxury-gold transition-colors text-brand-cream/80"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="flex flex-col space-y-6">
            <h4 className="font-serif text-[10px] uppercase tracking-[0.3em] text-brand-cream/40">El Círculo</h4>
            <div className="space-y-4">
              <p className="font-serif italic text-sm text-brand-cream/60 tracking-wider">Únete a nuestra Selección VIP</p>
              <NewsletterForm />
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 bg-black/40 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-[1600px] mx-auto flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-[10px] tracking-[0.3em] text-brand-cream/30 uppercase">
            © 2026 By Tamara Jewels. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
