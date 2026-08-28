export default function CollectionLoading() {
  return (
    <div className="pt-32 pb-24 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 w-full min-h-screen">
      {/* Editorial Header Skeleton */}
      <div className="mb-16 md:mb-24 flex flex-col items-center md:items-start border-b border-brand-cream/10 pb-12">
        <div className="h-12 md:h-20 w-64 bg-neutral-950 animate-pulse duration-[2000ms] mb-6 rounded-sm" />
        <div className="h-4 w-full max-w-xl bg-neutral-950 animate-pulse duration-[2000ms] mb-2 rounded-sm" />
        <div className="h-4 w-48 bg-neutral-950 animate-pulse duration-[2000ms] rounded-sm" />
      </div>

      {/* Luxury Product Grid Skeleton (Sync with ProductGrid.tsx) */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 lg:gap-x-10 lg:gap-y-20 w-full">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-4 md:space-y-6">
            {/* Image Placeholder */}
            <div className="aspect-[2/3] bg-neutral-950 animate-pulse duration-[2000ms] w-full rounded-sm" />
            
            {/* Details Placeholder */}
            <div className="space-y-2">
              <div className="h-3 w-3/4 bg-neutral-950 animate-pulse duration-[2000ms] rounded-sm" />
              <div className="h-3 w-1/4 bg-neutral-950 animate-pulse duration-[2000ms] rounded-sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
