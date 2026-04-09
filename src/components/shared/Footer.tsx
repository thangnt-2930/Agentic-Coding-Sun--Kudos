interface FooterProps {
  copyrightText?: string;
}

export function Footer({
  copyrightText = "Bản quyền thuộc về Sun* © 2025",
}: FooterProps) {
  return (
    <footer className="relative z-[5] w-full px-4 py-6 sm:px-12 sm:py-8 lg:px-[var(--spacing-footer-x)] lg:py-[var(--spacing-footer-y)] border-t border-[var(--color-divider)] flex items-center justify-center">
      <span className="font-[family-name:var(--font-montserrat-alt)] text-base font-bold leading-6 text-white text-center">
        {copyrightText}
      </span>
    </footer>
  );
}
