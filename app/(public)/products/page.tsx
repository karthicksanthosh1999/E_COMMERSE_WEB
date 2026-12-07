import type { Metadata } from "next";

import Catalogue from "./catalogue";
import { CATEGORIES } from "@/data/products";
import type { CategorySlug } from "@/types/product";

export const metadata: Metadata = {
  title: "Shop all products",
  description: "Browse sarees, shirts and trunks from Sri Gowri and order on WhatsApp.",
};

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const { category } = await searchParams;
  const initial = CATEGORIES.some((c) => c.slug === category) ? (category as CategorySlug) : "all";

  // `key` resets the filters when the header links change the category.
  return <Catalogue key={initial} initialCategory={initial} />;
}
