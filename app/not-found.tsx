import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="min-h-[80dvh] flex flex-col items-center justify-center bg-black text-white px-4 sm:px-6 lg:px-8 text-center bg-transparent">
      <div className="max-w-xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out">
        
        {/* Editorial Message */}
        <div className="space-y-4">
          <span className="font-sans text-[10px] tracking-[0.5em] uppercase text-luxury-gold/60 font-medium">
            Error 404
          </span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-5xl text-brand-cream leading-tight tracking-tight">
            Esta pieza no se encuentra en nuestra selección actual
          </h1>
          <p className="font-sans text-[11px] md:text-[12px] uppercase tracking-[0.3em] text-neutral-500 leading-relaxed max-w-md mx-auto pt-4">
            Es posible que el enlace haya expirado o que la pieza haya sido retirada para un mantenimiento exclusivo.
          </p>
        </div>

        {/* Conversion Action */}
        <div className="pt-8 max-w-[280px] mx-auto w-full">
          <Link href="/collections/all" className="block w-full">
            <Button variant="ghost" className="w-full">
              Volver a la Galería
            </Button>
          </Link>
        </div>

        {/* Brand Soul Decoration */}
        <div className="pt-12 opacity-10 flex flex-col items-center">
            <div className="w-[1px] h-16 bg-luxury-gold mb-4" />
            <span className="font-serif italic text-sm tracking-widest">By Tamara</span>
        </div>
      </div>
    </main>
  );
}
