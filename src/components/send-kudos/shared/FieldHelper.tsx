import type { ReactNode } from "react";

interface FieldHelperProps {
  id?: string;
  variant?: "hint" | "error";
  children: ReactNode;
}

export function FieldHelper({ id, variant = "hint", children }: FieldHelperProps) {
  const color = variant === "error" ? "text-[var(--color-kudo-error)]" : "text-[var(--color-bg-primary)]";
  return (
    <p
      id={id}
      className={`text-base leading-6 font-bold tracking-[0.5px] ${color} font-[family-name:var(--font-montserrat)]`}
      role={variant === "error" ? "alert" : undefined}
    >
      {children}
    </p>
  );
}
