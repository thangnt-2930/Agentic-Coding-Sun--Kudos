import Image from "next/image";
import { KudosInputBar } from "./KudosInputBar";

interface KudosHeroProps {
  title: string;
  inputPlaceholder: string;
  onInputClick?: () => void;
}

export function KudosHero({ title, inputPlaceholder, onInputClick }: KudosHeroProps) {
  return (
    <section className="relative w-full h-[512px]">
      {/* Background image */}
      <Image
        src="/assets/live-board/kv-background.png"
        alt=""
        fill
        priority
        className="object-cover"
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(25deg, #00101A 14.74%, rgba(0, 19, 32, 0.00) 47.8%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full px-4 sm:px-10 lg:px-[var(--spacing-page-x)] pb-12 lg:pb-16">
        <div className="flex flex-col gap-6 max-w-4xl">
          {/* Title */}
          <h1 className="font-[family-name:var(--font-montserrat)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight lg:leading-[44px] text-white">
            {title}
          </h1>

          {/* Decorative KUDOS branding */}
          <div className="flex items-center gap-4">
            <span
              className="text-[60px] sm:text-[80px] lg:text-[139.78px] font-normal leading-none tracking-[-0.13em] text-[#DBD1C1]"
              style={{ fontFamily: "'SVN-Gotham', var(--font-montserrat), sans-serif" }}
              aria-hidden="true"
            >
              KUDOS
            </span>
            <Image
              src="/assets/live-board/kudos-logo.svg"
              alt="Sun* Kudos Logo"
              width={80}
              height={80}
              className="lg:w-[100px] lg:h-[100px]"
            />
          </div>

          {/* Input bar */}
          <KudosInputBar placeholder={inputPlaceholder} onClick={onInputClick} />
        </div>
      </div>
    </section>
  );
}
