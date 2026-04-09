import Image from "next/image";
import { LanguageSelector } from "@/components/shared/LanguageSelector";

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full h-auto sm:h-20 px-4 sm:px-12 lg:px-[var(--spacing-header-x)] py-[var(--spacing-header-y)] bg-[var(--color-header-bg)] backdrop-blur-[8px] z-10 flex items-center justify-between">
      <Image
        src="/assets/logo-saa.png"
        alt="Sun Annual Awards 2025"
        width={52}
        height={48}
        className="w-10 sm:w-[52px] h-auto"
      />
      <LanguageSelector />
    </header>
  );
}
