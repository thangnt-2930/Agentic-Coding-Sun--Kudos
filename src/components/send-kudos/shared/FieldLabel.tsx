import type { ReactNode } from "react";

interface FieldLabelProps {
  htmlFor?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export function FieldLabel({ htmlFor, required, className, children }: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`flex items-center gap-1 text-[22px] leading-7 font-bold text-[var(--color-bg-primary)] font-[family-name:var(--font-montserrat)] shrink-0 ${className ?? ""}`}
    >
      <span>{children}</span>
      {required && (
        <span aria-hidden="true" className="text-[var(--color-kudo-required)] text-base leading-5">
          *
        </span>
      )}
    </label>
  );
}
