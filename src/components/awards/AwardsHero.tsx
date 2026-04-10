import Image from "next/image";

export function AwardsHero() {
  return (
    <section className="relative h-[280px] sm:h-[340px] lg:h-[400px] overflow-hidden">
      <Image
        src="/assets/hero-bg.png"
        alt=""
        fill
        priority
        className="object-cover object-top"
        aria-hidden="true"
        sizes="100vw"
      />

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-[5] h-full flex items-end px-4 pb-8 sm:px-12 sm:pb-12 lg:px-[var(--spacing-page-x)] lg:pb-[60px]">
        <Image
          src="/assets/root-further-logo.png"
          alt="Root Further - Sun Annual Awards 2025"
          width={451}
          height={200}
          priority
          className="w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[451px] h-auto object-contain"
        />
      </div>
    </section>
  );
}
