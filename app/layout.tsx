import type { Metadata } from "next";
import { Geist, Geist_Mono, EB_Garamond } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import { CartProvider } from "@/components/cart/cart-context";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { NavbarWrapper } from "@/components/layout/NavbarWrapper";
import { FooterWrapper } from "@/components/layout/FooterWrapper";
import { ToastProvider } from "@/components/ui/toast-provider";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { DynamicWidgets } from "@/components/common/DynamicWidgets";
import { VisibilityRetention } from "@/components/common/VisibilityRetention";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_VERCEL_URL
  ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
  : "https://bytamarajewels.cl"; // Cambiado a .cl

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'By Tamara Jewels | Alta Joyería de Autor',
    template: '%s | By Tamara Jewels',
  },
  description: "Piezas artesanales que unen la herencia de 'El Círculo' con la vanguardia tecnológica. Descubre nuestra selección exclusiva de alta joyería.",
  keywords: ['Joyería de autor', 'diseño exclusivo', 'accesorios de lujo', 'piezas únicas', 'By Tamara'],
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://bytamarajewels.cl', // Cambiado a .cl
    siteName: 'By Tamara Jewels',
    title: 'By Tamara Jewels | Alta Joyería de Autor',
    description: "Piezas artesanales que unen la herencia de 'El Círculo' con la vanguardia tecnológica.",
    images: [
      {
        url: '/images/logo-tamara.png',
        width: 1200,
        height: 630,
        alt: 'By Tamara Jewels Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'By Tamara Jewels | Alta Joyería de Autor',
    description: 'Diseño de autor y exclusividad en cada detalle.',
    images: ['/images/logo-tamara.png'],
  },
  // ELIMINADO EL OBJETO ICONS PARA USAR icon.png Y apple-icon.png AUTOMÁTICAMENTE
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${ebGaramond.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-brand-cream">
        <CartProvider>
          <Suspense fallback={<div className="h-16 bg-black" />}>
            <NavbarWrapper />
          </Suspense>

          <CartDrawer />
          <main className="flex-grow">{children}</main>

          <Suspense fallback={<div className="h-64 bg-black" />}>
            <FooterWrapper />
          </Suspense>

          <ToastProvider />
          <DynamicWidgets />
          <VisibilityRetention />
        </CartProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
