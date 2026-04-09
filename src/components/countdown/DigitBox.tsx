interface DigitBoxProps {
  digit: string;
}

export function DigitBox({ digit }: DigitBoxProps) {
  return (
    <div className="relative w-12 h-[77px] sm:w-[60px] sm:h-24 lg:w-[77px] lg:h-[123px] flex items-center justify-center">
      {/* Glassmorphism background layer — opacity on this div only */}
      <div
        className="absolute inset-0 rounded-lg sm:rounded-xl opacity-50"
        style={{
          border: "0.75px solid #FFEA9E",
          background: "linear-gradient(180deg, #FFF 0%, rgba(255, 255, 255, 0.1) 100%)",
          backdropFilter: "blur(24.96px)",
          WebkitBackdropFilter: "blur(24.96px)",
        }}
      />
      {/* Digit text — full opacity on top */}
      <span className="relative z-[1] font-[family-name:var(--font-digital)] text-[40px] sm:text-[56px] lg:text-[73.73px] text-white leading-none text-center">
        {digit}
      </span>
    </div>
  );
}
