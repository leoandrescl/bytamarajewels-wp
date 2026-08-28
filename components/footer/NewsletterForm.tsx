"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage('Email inválido');
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
        setMessage(data.error || 'Algo salió mal');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Error de conexión');
    }
  };

  return (
    <div className="relative min-h-[80px]">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col space-y-2 py-4"
          >
            <span className="font-serif italic text-sm text-luxury-gold tracking-widest animate-pulse">
              Bienvenida a la Selección VIP
            </span>
            <p className="text-[9px] uppercase tracking-[0.3em] text-brand-cream/40">
              Pronto recibirás noticias nuestras.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col space-y-4"
          >
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="TU EMAIL"
                disabled={status === 'loading'}
                className="w-full bg-transparent border-b border-white/10 py-2 text-[10px] tracking-widest uppercase focus:outline-none focus:border-luxury-gold transition-colors font-sans text-brand-cream disabled:opacity-50"
                required
              />
              {status === 'error' && (
                <span className="absolute -bottom-5 left-0 text-[8px] uppercase tracking-widest text-red-400 font-sans">
                  {message}
                </span>
              )}
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="text-left font-sans text-[10px] uppercase tracking-[0.3em] font-medium hover:text-luxury-gold transition-colors text-brand-cream disabled:opacity-50 flex items-center space-x-2"
            >
              {status === 'loading' ? (
                <span className="flex items-center space-x-3">
                  <svg className="animate-spin h-3 w-3 text-luxury-gold" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Procesando...</span>
                </span>
              ) : (
                "Suscribirse"
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
