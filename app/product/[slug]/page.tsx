import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { ProductDetailPage } from "./ProductDetailPage";

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

async function ProductDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = FEATURED_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailPage product={product} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-36 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-neutral-300 border-t-neutral-900 rounded-full animate-spin" />
        </div>
      }
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}
