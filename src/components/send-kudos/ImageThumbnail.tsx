"use client";

import Image from "next/image";
import { CloseTinyIcon } from "@/components/icons/CloseTinyIcon";
import { SpinnerIcon } from "@/components/icons/SpinnerIcon";
import type { UploadedImage } from "@/types/send-kudos";

interface ImageThumbnailProps {
  image: UploadedImage;
  onRemove: (id: string) => void;
}

export function ImageThumbnail({ image, onRemove }: ImageThumbnailProps) {
  return (
    <div className="relative w-20 h-20 rounded-[18px] border border-[var(--color-border-gold)] bg-white overflow-hidden">
      {image.url && !image.uploading && (
        <Image
          src={image.url}
          alt=""
          width={80}
          height={80}
          className="w-full h-full object-cover"
          unoptimized
        />
      )}
      {image.uploading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80">
          <SpinnerIcon className="w-6 h-6 animate-spin text-[var(--color-border-gold)]" />
        </div>
      )}
      {image.error && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-kudo-error)]/10 text-[10px] leading-tight text-[var(--color-kudo-error)] p-1 text-center">
          {image.error}
        </div>
      )}
      <button
        type="button"
        aria-label="Xóa ảnh"
        onClick={() => onRemove(image.id)}
        disabled={image.uploading}
        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[var(--color-kudo-error)] text-white flex items-center justify-center disabled:opacity-50"
      >
        <CloseTinyIcon />
      </button>
    </div>
  );
}
