"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Submit error:', error);
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-deep-black pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        <header className="mb-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-brand-cream mb-6"
          >
            Contacto
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-[11px] tracking-[0.3em] uppercase text-brand-cream/40"
          >
            Boutique & Joyería de Autor
          </motion.p>
        </header>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-20 space-y-6"
            >
              <h2 className="font-serif text-2xl text-luxury-gold italic">Gracias por escribirnos</h2>
              <p className="font-sans text-xs tracking-widest text-brand-cream/60 uppercase max-w-xs mx-auto leading-loose">
                Hemos recibido tu mensaje. Nos pondremos en contacto contigo a la brevedad para brindarte una atención personalizada.
              </p>
              <button 
                onClick={() => setStatus('idle')}
                className="font-sans text-[10px] tracking-[0.3em] uppercase underline hover:text-luxury-gold transition-colors"
              >
                Enviar otro mensaje
              </button>
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="space-y-8">
                <div className="relative group">
                  <input
                    type="text"
                    required
                    placeholder="NOMBRE"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] tracking-[0.2em] font-sans text-brand-cream outline-none focus:border-luxury-gold transition-all duration-500 placeholder:text-brand-cream/20 uppercase"
                  />
                </div>
                
                <div className="relative group">
                  <input
                    type="email"
                    required
                    placeholder="EMAIL"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] tracking-[0.2em] font-sans text-brand-cream outline-none focus:border-luxury-gold transition-all duration-500 placeholder:text-brand-cream/20 uppercase"
                  />
                </div>

                <div className="relative group">
                  <textarea
                    required
                    rows={4}
                    placeholder="MENSAJE"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] tracking-[0.2em] font-sans text-brand-cream outline-none focus:border-luxury-gold transition-all duration-500 placeholder:text-brand-cream/20 uppercase resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-center pt-6">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-brand-cream text-deep-black py-4 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-wait flex items-center justify-center cursor-pointer"
                >
                  {status === 'loading' ? (
                    <span className="flex items-center space-x-2">
                      <svg className="animate-spin h-4 w-4 text-deep-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Enviando...</span>
                    </span>
                  ) : (
                    'Enviar Mensaje'
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <section className="mt-32 pt-24 border-t border-white/5 text-center space-y-8">
           <div className="space-y-2">
             <h4 className="font-serif text-[10px] uppercase tracking-[0.3em] text-brand-cream/30">Visítanos</h4>
             <p className="font-sans text-[11px] tracking-widest text-brand-cream/60 uppercase">Santiago, Chile</p>
           </div>
           <div className="space-y-2">
             <h4 className="font-serif text-[10px] uppercase tracking-[0.3em] text-brand-cream/30">Email Directo</h4>
             <p className="font-sans text-[11px] tracking-widest text-brand-cream/60 uppercase">contacto@bytamarajewels.com</p>
           </div>
        </section>
      </div>
    </main>
  );
}
