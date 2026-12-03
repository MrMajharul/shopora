"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  discountPercentage?: number;
}

/**
 * Editorial product image gallery with selectable thumbnail strip.
 */
export function ProductGallery({
  images,
  productName,
  discountPercentage = 0,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeImages = images.length > 0 ? images : [];
  const activeImage = safeImages[selectedIndex] ?? safeImages[0] ?? "";

  return (
    <div className="space-y-4">
      {/* Main Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-border bg-surface">
        {activeImage && (
          <Image
            src={activeImage}
            alt={`${productName} — view ${selectedIndex + 1}`}
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover transition-opacity duration-300"
          />
        )}

        {discountPercentage > 0 && (
          <span className="pointer-events-none absolute left-4 top-4 border border-border bg-background/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-accent backdrop-blur-sm">
            Save {discountPercentage}%
          </span>
        )}
      </div>

      {/* Thumbnail Strip */}
      {safeImages.length > 1 && (
        <div
          className="grid grid-cols-4 gap-3 sm:grid-cols-5"
          role="group"
          aria-label="Product image thumbnails"
        >
          {safeImages.map((src, index) => {
            const isSelected = index === selectedIndex;

            return (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image ${index + 1} of ${productName}`}
                aria-pressed={isSelected}
                className={cn(
                  "relative aspect-[3/4] overflow-hidden border bg-surface transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "border-primary ring-1 ring-primary"
                    : "border-border opacity-75 hover:border-primary/50 hover:opacity-100",
                )}
              >
                <Image
                  src={src}
                  alt={`${productName} thumbnail ${index + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
