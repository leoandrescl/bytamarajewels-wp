"use client";

import { useCart } from './cart-context';
import { ShippingProgress } from './shipping-progress';
import { formatPrice } from '@/lib/utils';
import { 
  Drawer, 
  DrawerContent, 
  DrawerHeader, 
  DrawerTitle,
  DrawerDescription 
} from '@/components/ui/drawer';
import { AnimatePresence } from 'framer-motion';
import { CartItem } from './cart-item';
import { Button } from '../ui/button';
import { MessageCircle } from 'lucide-react';

// ─── Checkout URL Normalizer ───────────────────────────────────────────────────
/**
 * When a custom domain is configured in Shopify, the checkoutUrl returned
 * by the Storefront API uses that custom domain (e.g. bytamarajewels.cl/cart/c/...)
 * which Next.js intercepts as an internal route, resulting in a blank page.
 *
 * This function force-replaces the hostname with the raw .myshopify.com store
 * domain so the browser always performs a full external navigation to Shopify's
 * hosted checkout — bypassing Next.js routing entirely.
 */
function ensureExternalCheckoutUrl(checkoutUrl: string): string {
  const shopifyDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
  if (!shopifyDomain || !checkoutUrl) return checkoutUrl;

  try {
    const url = new URL(checkoutUrl);
    // Already pointing to myshopify.com — nothing to do.
    if (url.hostname.endsWith('myshopify.com')) return checkoutUrl;
    // Replace custom domain with the raw Shopify store domain.
    url.hostname = shopifyDomain;
    return url.toString();
  } catch {
    return checkoutUrl;
  }
}

// ─── WhatsApp Message Generator ───────────────────────────────────────────────
function generateWhatsAppMessage(items: any[], totalPrice: number): string {
  const header = `Hola Tamara Jewels ✨, me gustaría finalizar mi pedido de autor:`;

  const itemLines = items
    .map((item) => {
      const title = item.merchandise?.product?.title || item.title || 'Pieza';
      const qty = item.quantity;
      const unitPrice = parseFloat(item.cost?.amountPerQuantity?.amount || item.cost?.totalAmount?.amount / qty || 0);
      const formattedPrice = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(unitPrice);
      return `• ${qty}x ${title} (${formattedPrice})`;
    })
    .join('\n');

  const formattedTotal = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(totalPrice);
  const footer = `💰 Total: ${formattedTotal}\n\n¿Me podrías indicar los datos para la transferencia?`;

  return `${header}\n\n${itemLines}\n\n${footer}`;
}

function handleWhatsAppCheckout(items: any[], totalPrice: number) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '56900000000';
  const message = generateWhatsAppMessage(items, totalPrice);
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${number}?text=${encoded}`;

  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'whatsapp_checkout_click', {
      event_category: 'checkout',
      event_label: 'whatsapp_vs_traditional',
      value: totalPrice,
    });
  }

  window.open(url, '_blank', 'noopener,noreferrer');
}

// ─── Cart Drawer ───────────────────────────────────────────────────────────────
export function CartDrawer() {
  const { cart, isCartOpen, closeCart } = useCart();
  const items = cart?.lines?.edges.map((e: any) => e.node) || [];

  const subtotal = items.reduce((acc: number, item: any) => {
    return acc + parseFloat(item.cost.totalAmount.amount);
  }, 0);

  const handleCheckout = () => {
    if (!cart?.checkoutUrl) return;
    // Normalise URL to avoid Next.js intercepting Shopify's /cart/c/... path
    const externalUrl = ensureExternalCheckoutUrl(cart.checkoutUrl);
    window.location.assign(externalUrl);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <Drawer open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
          <DrawerContent className="flex flex-col">
            <DrawerHeader>
              <DrawerTitle>Mi Selección</DrawerTitle>
              <DrawerDescription>Gestiona las piezas de autor de tu colección personal.</DrawerDescription>
            </DrawerHeader>

            <div className="flex-1 overflow-y-auto no-scrollbar p-6 flex flex-col">
              {items.length > 0 && <ShippingProgress />}

              <div className="space-y-6 mt-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full space-y-4 pt-40">
                    <p className="text-neutral-500 font-light text-center uppercase tracking-[.3em] text-[10px]">Tu selección está vacía.</p>
                    <button onClick={closeCart} className="text-luxury-gold uppercase tracking-widest text-[10px] hover:text-white cursor-pointer underline underline-offset-8">
                      Continuar Explorando
                    </button>
                  </div>
                ) : (
                  items.map((item: any) => (
                    <CartItem key={item.id} item={item} />
                  ))
                )}
              </div>
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-black/40 backdrop-blur-md space-y-3">
                <div className="flex justify-between items-center mb-6 text-brand-cream">
                  <span className="text-[10px] tracking-[0.4em] uppercase opacity-40">Subtotal</span>
                  <span className="font-serif text-xl">
                    {formatPrice(subtotal.toString())}
                  </span>
                </div>

                {/* Primary: Traditional Checkout */}
                <Button onClick={handleCheckout} variant="primary">
                  Finalizar Pedido
                </Button>

                {/* Secondary: WhatsApp Concierge */}
                <Button
                  onClick={() => handleWhatsAppCheckout(items, subtotal)}
                  variant="whatsapp"
                >
                  <MessageCircle size={14} strokeWidth={1.5} className="mr-2 shrink-0" />
                  Finalizar por WhatsApp
                </Button>
              </div>
            )}
          </DrawerContent>
        </Drawer>
      )}
    </AnimatePresence>
  );
}
