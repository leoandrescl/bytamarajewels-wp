"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useToastStore } from '@/store/use-toast';

export function ToastProvider() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center space-y-4 pointer-events-none w-full max-w-md px-6">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="pointer-events-auto bg-deep-black/60 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center space-x-3 group"
          >
            <span className="text-xs tracking-[0.2em] uppercase text-brand-cream font-sans">
              {toast.message}
            </span>
            <button 
              onClick={() => removeToast(toast.id)}
              className="text-neutral-500 hover:text-white transition-colors ml-2 cursor-pointer"
            >
              ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
