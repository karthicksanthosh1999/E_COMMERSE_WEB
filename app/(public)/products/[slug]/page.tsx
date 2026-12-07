import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProductView from "./product-view";
import { PRODUCTS, getProduct } from "@/data/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.title, description: product.description };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
  const more = PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);

  return <ProductView product={product} related={[...related, ...more].slice(0, 4)} />;
}
