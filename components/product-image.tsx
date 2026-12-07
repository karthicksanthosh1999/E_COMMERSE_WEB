"use client";

import { useState } from "react";
import { Shirt, Sparkles, Layers } from "lucide-react";

import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types/product";

const ICONS = { sarees: Sparkles, shirts: Shirt, trunks: Layers } as const;

interface ProductImageProps {
  src?: string;
  alt: string;
  category?: CategorySlug;
  /** Shown inside the placeholder when the photo is missing. */
  label?: string;
  className?: string;
  priority?: boolean;
}

/**
 * Photo with a brand-styled fallback. If the URL is missing or fails to load
 * (e.g. a placeholder link), a burgundy/gold tile is shown instead of a broken image.
 */
export default function ProductImage({
  src,
  alt,
  category = "sarees",
  label,
  className,
  priority,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showFallback = !src || failedSrc === src;
  const Icon = ICONS[category];

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-brand-burgundy p-4 text-center",
          className,
        )}
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#d9ac48_1px,transparent_1px)] [background-size:18px_18px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(250,192,33,0.18),transparent_60%)]" />
        <div className="relative flex size-14 items-center justify-center rounded-full border border-brand-gold/50 bg-brand-burgundy-dark text-brand-gold">
          <Icon className="size-6" strokeWidth={1.5} />
        </div>
        {label && (
          <p className="relative line-clamp-2 max-w-[80%] font-serif text-sm font-medium leading-snug text-brand-cream/90">
            {label}
          </p>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
