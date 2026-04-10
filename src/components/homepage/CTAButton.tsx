import Link from "next/link";
import { ArrowUpIcon } from "@/components/icons/ArrowUpIcon";

interface CTAButtonProps {
  variant: "filled" | "outline";
  href: string;
  label: string;
}

export function CTAButton({ variant, href, label }: CTAButtonProps) {
  const baseClasses =
    "h-12 px-6 rounded-[var(--radius-btn)] flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-base font-bold leading-6 tracking-[0.5px] uppercase transition-all duration-150 ease-in-out focus-visible:outline-2 focus-visible:outline-[var(--color-accent-gold)] focus-visible:outline-offset-2";

  const variantClasses =
    variant === "filled"
      ? "bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] hover:bg-[var(--color-accent-gold-hover)] hover:shadow-[var(--shadow-btn-hover)] hover:-translate-y-px active:scale-[0.98] active:bg-[var(--color-accent-gold-active)]"
      : "border border-[var(--color-btn-outline-border)] text-white bg-transparent hover:bg-[var(--color-accent-gold)] hover:border-[var(--color-accent-gold)] hover:text-[var(--color-bg-primary)] active:scale-[0.98]";

  return (
    <Link href={href} className={`${baseClasses} ${variantClasses}`}>
      <span>{label}</span>
      <ArrowUpIcon className="w-5 h-5 rotate-45" />
    </Link>
  );
}
