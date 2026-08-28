"use client";

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { ShopifyProduct } from '@/types/shopify';

export const SORT_OPTIONS = [
  { name: 'Novedades', sortKey: 'CREATED_AT', reverse: true },
  { name: 'Precio: Mayor a Menor', sortKey: 'PRICE', reverse: true },
  { name: 'Precio: Menor a Mayor', sortKey: 'PRICE', reverse: false },
  { name: 'Relevancia', sortKey: 'RELEVANCE', reverse: false },
];

export function deriveProductTypes(products: ShopifyProduct[]): { type: string; count: number }[] {
  const countMap = new Map<string, number>();
  for (const p of products) {
    const type = p.productType?.trim();
    if (!type) continue;
    countMap.set(type, (countMap.get(type) || 0) + 1);
  }
  return Array.from(countMap.entries())
    .map(([type, count]) => ({ type, count }))
    .filter((f) => f.count > 0)
    .sort((a, b) => a.type.localeCompare(b.type));
}

export function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get('sortKey') || 'CREATED_AT';
  const currentReverse = searchParams.get('reverse') === 'true';

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const option = SORT_OPTIONS.find((opt) => opt.name === e.target.value);
    const params = new URLSearchParams(searchParams.toString());
    if (option) {
      params.set('sortKey', option.sortKey);
      params.set('reverse', String(option.reverse));
    } else {
      params.delete('sortKey');
      params.delete('reverse');
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const currentValue = SORT_OPTIONS.find(
    (opt) => opt.sortKey === currentSort && opt.reverse === currentReverse
  )?.name || SORT_OPTIONS[0].name;

  return (
    <div className="flex items-center space-x-4">
      <span className="text-luxury-gold uppercase tracking-widest text-xs hidden sm:inline-block">Ordenar Por</span>
      <div className="relative">
        <select
          value={currentValue}
          onChange={handleSortChange}
          className="appearance-none bg-transparent border-b border-neutral-700 text-brand-cream text-sm py-2 pr-8 pl-0 focus:outline-none focus:border-luxury-gold transition-colors cursor-pointer"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.name} value={option.name} className="bg-deep-black text-brand-cream">
              {option.name}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center text-luxury-gold">
          <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
