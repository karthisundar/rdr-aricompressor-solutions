"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Layers } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  fallbackLabel?: string;
}

/**
 * Wrapper around Next.js Image that gracefully falls back to a local image
 * or clean industrial placeholder if a Google Drive or remote asset fails to load.
 */
export function SafeImage({
  src,
  fallbackSrc,
  fallbackLabel = "Image unavailable",
  alt,
  className = "",
  ...rest
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  if (failed || !currentSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#111820] px-4 text-center"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F28C28]/35 bg-[#F28C28]/10 text-[#F28C28]">
          <Layers className="h-5 w-5" aria-hidden />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A7B3C2]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <Image
      {...rest}
      src={currentSrc}
      alt={alt}
      className={className}
      onError={handleError}
    />
  );
}
