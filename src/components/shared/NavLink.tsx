import Link from "next/link";

interface NavLinkProps {
  href: string;
  label: string;
  isActive?: boolean;
}

export function NavLink({ href, label, isActive = false }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 rounded transition-colors duration-150 ease-in-out font-[family-name:var(--font-montserrat)] text-base leading-6 tracking-[0.15px] ${
        isActive
          ? "font-bold text-[var(--color-accent-gold)] underline underline-offset-4"
          : "font-semibold text-white/70 hover:text-[var(--color-accent-gold)]"
      }`}
      {...(isActive ? { "aria-current": "page" as const } : {})}
    >
      {label}
    </Link>
  );
}
