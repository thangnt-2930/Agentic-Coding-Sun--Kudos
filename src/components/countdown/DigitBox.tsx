interface DigitBoxProps {
  digit: string;
  size?: "default" | "small";
}

const sizeClasses = {
  default: {
    container: "w-12 h-[77px] sm:w-[60px] sm:h-24 lg:w-[77px] lg:h-[123px]",
    text: "text-[40px] sm:text-[56px] lg:text-[73.73px]",
    radius: "rounded-lg sm:rounded-xl",
  },
  small: {
    container: "w-[33px] h-[53px] sm:w-[42px] sm:h-[67px] lg:w-[51px] lg:h-[82px]",
    text: "text-[32px] sm:text-[40px] lg:text-[49px]",
    radius: "rounded-md sm:rounded-lg",
  },
};

export function DigitBox({ digit, size = "default" }: DigitBoxProps) {
  const s = sizeClasses[size];

  return (
    <div className={`relative ${s.container} flex items-center justify-center`}>
      <div
        className={`absolute inset-0 ${s.radius} opacity-50`}
        style={{
          border: "0.75px solid #FFEA9E",
          background: "linear-gradient(180deg, #FFF 0%, rgba(255, 255, 255, 0.1) 100%)",
          backdropFilter: "blur(24.96px)",
          WebkitBackdropFilter: "blur(24.96px)",
        }}
      />
      <span className={`relative z-[1] font-[family-name:var(--font-digital)] ${s.text} text-white leading-none text-center`}>
        {digit}
      </span>
    </div>
  );
}
