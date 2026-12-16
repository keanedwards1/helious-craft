"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type PhotoProps = Pick<ImageProps, "alt" | "className" | "sizes" | "preload" | "fetchPriority"> & {
  /** Pexels photo id. */
  id: number;
};

/**
 * Stock photo from Pexels. Their CDN does the resizing, so Vercel's image optimizer (and its
 * quota) is never involved. `sizes` is how wide the image is drawn once it covers its box.
 * Hides itself if the photo fails to load.
 */
export function Photo({ id, alt, className, ...props }: PhotoProps) {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      {...props}
      alt={alt}
      src={`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`}
      loader={({ src, width }) => `${src}?auto=compress&cs=tinysrgb&w=${width}`}
      width={2400}
      height={1600}
      className={className}
      style={failed ? { opacity: 0 } : undefined}
      onError={() => setFailed(true)}
    />
  );
}
