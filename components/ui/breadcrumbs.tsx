import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  // The "back" target is the last item with an href (the parent collection or /collections/all)
  const backItem = [...items].reverse().find((item) => item.href);
  const backLabel = backItem?.label ?? 'Colecciones';
  const backHref = backItem?.href ?? '/collections/all';

  // Full crumb chain: Inicio + passed items
  const allItems: BreadcrumbItem[] = [
    { label: 'Inicio', href: '/' },
    ...items,
  ];

  return (
    <nav aria-label="Breadcrumb">
      {/* ── Mobile: single back-link (< md) ── */}
      <Link
        href={backHref}
        className="flex items-center gap-1.5 md:hidden text-[10px] tracking-[0.2em] uppercase font-light text-neutral-500 hover:text-luxury-gold transition-colors duration-300 group w-fit"
      >
        <ChevronRight
          size={10}
          className="rotate-180 opacity-60 group-hover:opacity-100 transition-opacity"
          strokeWidth={1.5}
        />
        {backLabel}
      </Link>

      {/* ── Desktop: full breadcrumb trail (≥ md) ── */}
      <ol
        className="hidden md:flex items-center gap-0 text-[9px] tracking-[0.3em] uppercase font-sans font-medium text-neutral-500 whitespace-nowrap overflow-hidden"
      >
        {allItems.map((item, idx) => {
          const isLast = idx === allItems.length - 1;
          return (
            <li key={idx} className="flex items-center min-w-0">
              {idx > 0 && (
                <ChevronRight
                  size={10}
                  className="mx-2 opacity-30 flex-shrink-0"
                  strokeWidth={1.5}
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-brand-cream transition-colors duration-300 truncate"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-brand-cream/60 truncate' : ''}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
