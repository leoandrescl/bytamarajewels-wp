"use client";

import { useEffect, useState } from 'react';
import { Button } from '../ui/button';

interface ProductWhatsAppProps {
  productTitle: string;
  className?: string;
}

export function ProductWhatsApp({ productTitle, className }: ProductWhatsAppProps) {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = "56984288075"; 
    const message = `Hola Tamara, estoy viendo la pieza "${productTitle}" y me gustaría recibir más detalles sobre su disponibilidad y tiempos de entrega: ${currentUrl}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <Button
      variant="ghost"
      onClick={handleWhatsAppClick}
      className={className}
    >
      <span className="mt-0.5">
        Consultar por WhatsApp
      </span>
    </Button>
  );
}
