import React from "react";
import { notFound } from "next/navigation";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { ProductDetailClient } from "./ProductDetailClient";

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = FEATURED_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
