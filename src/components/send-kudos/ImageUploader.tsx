"use client";

import { useRef } from "react";
import { PlusIcon } from "@/components/icons/PlusIcon";
import type { UploadedImage } from "@/types/send-kudos";
import { FieldLabel } from "./shared/FieldLabel";
import { MaxCount } from "./shared/MaxCount";
import { ImageThumbnail } from "./ImageThumbnail";

interface ImageUploaderProps {
  images: UploadedImage[];
  onAdd: (files: File[]) => void;
  onRemove: (id: string) => void;
}

export function ImageUploader({ images, onAdd, onRemove }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const canAddMore = images.length < 5;

  return (
    <div className="flex w-full flex-row items-center gap-4">
      <FieldLabel>Image</FieldLabel>
      <div className="flex flex-1 flex-wrap items-center gap-4">
        {images.map((img) => (
          <ImageThumbnail key={img.id} image={img} onRemove={onRemove} />
        ))}
        {canAddMore && (
          <div className="flex flex-col items-center gap-0.5">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-12 items-center gap-2 px-3 py-1 rounded-lg border border-[var(--color-border-gold)] bg-white text-[var(--color-text-muted)] text-[11px] leading-4 font-bold tracking-[0.5px] font-[family-name:var(--font-montserrat)] hover:bg-[var(--color-accent-gold-10)]"
            >
              <PlusIcon className="w-4 h-4" />
              <span>Image</span>
            </button>
            <MaxCount value={5} />
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            if (files.length > 0) onAdd(files);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
