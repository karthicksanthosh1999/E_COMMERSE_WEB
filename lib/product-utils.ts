import type { Product } from "@/types/product";

export const averageRating = (product: Product) =>
  product.reviews.length
    ? product.reviews.reduce((t, r) => t + r.rating, 0) / product.reviews.length
    : 0;

export const discountPercent = (product: Product) =>
  product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;
