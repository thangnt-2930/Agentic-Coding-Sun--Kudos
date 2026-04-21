"use client";

import { useState } from "react";
import type { Hashtag } from "@/types/live-board";
import { FieldLabel } from "./shared/FieldLabel";
import { FieldHelper } from "./shared/FieldHelper";
import { HashtagChip } from "./HashtagChip";
import { AddHashtagButton } from "./AddHashtagButton";
import { HashtagPickerPopover } from "./HashtagPickerPopover";

interface HashtagFieldProps {
  value: Hashtag[];
  error?: string;
  onAdd: (h: Hashtag) => void;
  onRemove: (id: string) => void;
}

export function HashtagField({ value, error, onAdd, onRemove }: HashtagFieldProps) {
  const [open, setOpen] = useState(false);
  const helperId = "hashtag-helper";
  const canAddMore = value.length < 5;

  return (
    <div className="flex w-full flex-col gap-1">
      <div className="flex w-full flex-row items-start gap-4">
        <FieldLabel required>Hashtag</FieldLabel>
        <div className="flex flex-1 flex-row flex-wrap items-center gap-2 relative">
          {value.map((h) => (
            <HashtagChip key={h.id} hashtag={h} onRemove={onRemove} />
          ))}
          {canAddMore && <AddHashtagButton onClick={() => setOpen((v) => !v)} />}
          {open && (
            <HashtagPickerPopover
              selectedIds={value.map((h) => h.id)}
              onSelect={(h) => {
                onAdd(h);
                setOpen(false);
              }}
              onClose={() => setOpen(false)}
            />
          )}
        </div>
      </div>
      {error && <FieldHelper id={helperId} variant="error">{error}</FieldHelper>}
    </div>
  );
}
