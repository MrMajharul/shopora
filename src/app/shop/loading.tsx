import { Container } from "@/components/ui";

export default function ShopLoading() {
  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <Container className="space-y-10 lg:space-y-12">
        <div className="space-y-4 border-b border-border pb-8">
          <div className="h-3 w-28 animate-pulse bg-surface" />
          <div className="h-10 w-72 animate-pulse bg-surface" />
          <div className="h-4 w-96 max-w-full animate-pulse bg-surface" />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="hidden space-y-4 lg:col-span-3 lg:block">
            <div className="h-10 animate-pulse border border-border bg-surface/60" />
            <div className="h-48 animate-pulse border border-border bg-surface/40" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <div className="aspect-[3/4] animate-pulse border border-border bg-surface/60" />
                <div className="h-3 w-20 animate-pulse bg-surface" />
                <div className="h-4 w-44 animate-pulse bg-surface" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
