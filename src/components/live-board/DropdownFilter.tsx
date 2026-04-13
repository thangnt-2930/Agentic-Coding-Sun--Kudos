"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@/components/icons/ChevronDownIcon";

interface DropdownOption {
  id: string;
  name: string;
}

interface DropdownFilterProps {
  label: string;
  options: DropdownOption[];
  value: string | null;
  onChange: (id: string | null) => void;
}

export function DropdownFilter({ label, options, value, onChange }: DropdownFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const safeOptions = Array.isArray(options) ? options : [];
  const selectedOption = safeOptions.find((o) => o.id === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex items-center gap-2 px-4 py-2 rounded
          font-[family-name:var(--font-montserrat)] text-base font-bold text-white
          transition-colors duration-150
          hover:bg-white/[0.08]
        "
      >
        <span>{selectedOption?.name ?? label}</span>
        <ChevronDownIcon
          className={`transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 min-w-[200px] max-h-60 overflow-y-auto rounded-lg bg-[#0A1218] border border-[var(--color-border-gold)] shadow-lg z-50">
          {/* Clear filter option */}
          <button
            type="button"
            onClick={() => {
              onChange(null);
              setIsOpen(false);
            }}
            className={`
              w-full text-left px-4 py-2.5
              font-[family-name:var(--font-montserrat)] text-sm font-bold
              ${!value ? "text-[var(--color-accent-gold)]" : "text-white/70"}
              hover:bg-white/[0.08]
            `}
          >
            {label} (All)
          </button>

          {safeOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                onChange(option.id);
                setIsOpen(false);
              }}
              className={`
                w-full text-left px-4 py-2.5
                font-[family-name:var(--font-montserrat)] text-sm font-bold
                ${value === option.id ? "text-[var(--color-accent-gold)]" : "text-white/70"}
                hover:bg-white/[0.08]
              `}
            >
              {option.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
