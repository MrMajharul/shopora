import { Container } from "@/components/ui";

export default function ProductDetailLoading() {
  return (
    <div className="py-10 sm:py-14 lg:py-16">
      <Container className="space-y-12">
        <div className="h-4 w-64 animate-pulse bg-surface" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-4 lg:col-span-7">
            <div className="aspect-[3/4] w-full animate-pulse border border-border bg-surface/60" />
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-[3/4] animate-pulse border border-border bg-surface/50"
                />
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="h-3 w-28 animate-pulse bg-surface" />
            <div className="h-10 w-3/4 animate-pulse bg-surface" />
            <div className="h-6 w-24 animate-pulse bg-surface" />
            <div className="h-24 w-full animate-pulse bg-surface/60" />
            <div className="h-12 w-full animate-pulse bg-surface" />
          </div>
        </div>
      </Container>
    </div>
  );
}
