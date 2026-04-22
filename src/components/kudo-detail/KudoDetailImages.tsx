"use client";

import Image from "next/image";

interface KudoDetailImagesProps {
  images: string[];
}

export function KudoDetailImages({ images }: KudoDetailImagesProps) {
  if (images.length === 0) return null;
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
      {images.map((url, i) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block aspect-square rounded-xl overflow-hidden border border-[var(--color-border-gold)]/30 hover:opacity-90 transition-opacity focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-gold)]"
          aria-label={`Ảnh ${i + 1}`}
        >
          <Image
            src={url}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, 180px"
            className="object-cover"
            unoptimized
          />
        </a>
      ))}
    </div>
  );
}
