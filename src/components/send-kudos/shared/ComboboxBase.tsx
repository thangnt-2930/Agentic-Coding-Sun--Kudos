"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@/components/icons/ChevronDownIcon";

export interface ComboboxOption<T> {
  key: string;
  label: string;
  value: T;
}

interface ComboboxBaseProps<T> {
  id?: string;
  value: string;
  placeholder?: string;
  disabled?: boolean;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
  options: Array<ComboboxOption<T>>;
  loading?: boolean;
  emptyText?: string;
  allowFreeInput?: boolean;
  onInputChange: (value: string) => void;
  onSelect: (option: ComboboxOption<T>) => void;
  renderOption?: (option: ComboboxOption<T>) => ReactNode;
}

export function ComboboxBase<T>({
  id,
  value,
  placeholder,
  disabled,
  ariaInvalid,
  ariaDescribedBy,
  options,
  loading,
  emptyText = "Không tìm thấy",
  allowFreeInput = false,
  onInputChange,
  onSelect,
  renderOption,
}: ComboboxBaseProps<T>) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const listId = `${inputId}-listbox`;
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [options.length]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, Math.max(0, options.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      if (open && options[activeIndex]) {
        e.preventDefault();
        onSelect(options[activeIndex]);
        setOpen(false);
      } else if (allowFreeInput && value.trim()) {
        setOpen(false);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className="relative flex-1">
      <div
        className={`flex h-14 items-center gap-2 px-6 rounded-lg border bg-white
          ${ariaInvalid ? "border-[var(--color-kudo-error)]" : "border-[var(--color-border-gold)]"}
          ${disabled ? "opacity-60" : ""}`}
      >
        <input
          id={inputId}
          role="combobox"
          type="text"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && options[activeIndex] ? `${listId}-${activeIndex}` : undefined}
          aria-invalid={ariaInvalid ?? undefined}
          aria-describedby={ariaDescribedBy}
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          onChange={(e) => {
            onInputChange(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none text-base leading-6 font-bold tracking-[0.15px] text-[var(--color-bg-primary)] placeholder:text-[var(--color-text-muted)] font-[family-name:var(--font-montserrat)]"
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label="Toggle list"
          onClick={() => setOpen((v) => !v)}
          className="shrink-0 text-[var(--color-bg-primary)]"
        >
          <ChevronDownIcon />
        </button>
      </div>
      {open && (
        <ul
          id={listId}
          role="listbox"
          style={{ zIndex: "var(--z-dropdown-above-modal)" }}
          className="absolute left-0 right-0 mt-1 max-h-64 overflow-auto rounded-lg border border-[var(--color-border-gold)] bg-white shadow-lg"
        >
          {loading && (
            <li className="px-4 py-2 text-base text-[var(--color-text-muted)]">Đang tải…</li>
          )}
          {!loading && options.length === 0 && (
            <li className="px-4 py-2 text-base text-[var(--color-text-muted)]">{emptyText}</li>
          )}
          {!loading &&
            options.map((opt, i) => (
              <li
                key={opt.key}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === activeIndex}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  onSelect(opt);
                  setOpen(false);
                }}
                className={`cursor-pointer px-4 py-2 text-base font-[family-name:var(--font-montserrat)] ${
                  i === activeIndex ? "bg-[var(--color-accent-gold-10)]" : ""
                }`}
              >
                {renderOption ? renderOption(opt) : opt.label}
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
