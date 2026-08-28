# By Tamara Jewels — WordPress Headless

Frontend Next.js para [bytamarajewels.cl](https://bytamarajewels.cl), conectado a WooCommerce en `cms.bytamarajewels.cl`.

## Stack

- **Frontend:** Next.js 16 + Tailwind CSS (Vercel)
- **CMS / tienda:** WordPress + WooCommerce (DigitalOcean / Plesk)

## Desarrollo local

```bash
cp .env.example .env.local
npm install
npm run dev
```

Variables mínimas:

```env
NEXT_PUBLIC_WP_URL=https://cms.bytamarajewels.cl
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Deploy (Vercel)

1. Importar repo `leoandrescl/bytamarajewels-wp`
2. Agregar `NEXT_PUBLIC_WP_URL` y `NEXT_PUBLIC_SITE_URL`
3. Deploy

## Notas

- El carrito redirige al checkout de WooCommerce en el CMS (`/?add-to-cart=...`).
- Los productos se leen vía WooCommerce Store API (público).
- Agrega productos y categorías en `cms.bytamarajewels.cl/wp-admin`.
