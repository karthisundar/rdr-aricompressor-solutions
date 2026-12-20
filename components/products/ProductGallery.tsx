"use client";

import { useState } from "react";
import Image from "next/image";

interface GalleryImage {
  src: string;
  alt: string;
}

interface ProductGalleryProps {
  images: GalleryImage[];
  imageFit?: "contain" | "cover";
}

export function ProductGallery({
  images,
  imageFit = "contain",
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex] ?? images[0];
  const isContain = imageFit === "contain";

  return (
    <div className="space-y-4">
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#293746] shadow-xl ${
          isContain ? "bg-[#F5F7FA] p-4 sm:p-6" : "bg-[#151E28]"
        }`}
      >
        <div className="relative h-full w-full">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={isContain ? "object-contain" : "object-cover"}
          />
        </div>
      </div>

      {images.length > 1 && (
        <div
          className="grid grid-cols-4 gap-3"
          role="group"
          aria-label="Product image gallery"
        >
          {images.map((img, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={img.src + idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1}: ${img.alt}`}
                aria-pressed={active}
                className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 bg-[#151E28] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] ${
                  active
                    ? "border-[#F28C28] shadow-md"
                    : "border-[#293746] opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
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
