"use client";

import dynamic from 'next/dynamic';

const WhatsAppConcierge = dynamic(() => import('./WhatsAppConcierge').then(mod => mod.WhatsAppConcierge), {
  ssr: false
});

export function DynamicWidgets() {
  return (
    <>
      <WhatsAppConcierge />
    </>
  );
}
