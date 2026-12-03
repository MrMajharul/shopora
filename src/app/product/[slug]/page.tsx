import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts, PRODUCTS } from "@/data";
import { ProductDetailView } from "@/components/product";
import { ProductGrid } from "@/components/shop";
import { Container, Divider, SectionHeader } from "@/components/ui";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Piece Not Found",
      description: "The requested piece could not be located in our collection.",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <div className="py-10 sm:py-14 lg:py-16">
      <Container className="space-y-16 lg:space-y-24">
        <ProductDetailView product={product} />

        <Divider />

        {/* Server-rendered Related Products */}
        <section className="space-y-10">
          <SectionHeader
            index="02"
            eyebrow="Curated Pairing"
            title="Related Products"
            description={`Explore complementary pieces selected from ${product.category} and across the atelier.`}
            action={
              <Link
                href={`/shop?category=${encodeURIComponent(product.category)}`}
                className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary underline underline-offset-4 transition-colors hover:text-accent"
              >
                View {product.category}
              </Link>
            }
          />

          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      </Container>
    </div>
  );
}
