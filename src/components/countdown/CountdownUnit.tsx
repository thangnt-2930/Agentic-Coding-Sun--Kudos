import { DigitBox } from "@/components/countdown/DigitBox";

interface CountdownUnitProps {
  value: number;
  label: string;
  size?: "default" | "small";
}

const sizeClasses = {
  default: {
    container: "gap-3 sm:gap-4 lg:gap-[21px] w-auto lg:w-[175px] h-auto lg:h-[192px]",
    digitRow: "gap-3 sm:gap-4 lg:gap-[21px]",
    label: "text-sm sm:text-2xl lg:text-4xl leading-5 sm:leading-8 lg:leading-[48px]",
  },
  small: {
    container: "gap-2 sm:gap-3 lg:gap-3 w-auto h-auto",
    digitRow: "gap-2 sm:gap-3 lg:gap-[14px]",
    label: "text-xs sm:text-base lg:text-xl leading-4 sm:leading-6 lg:leading-7",
  },
};

export function CountdownUnit({ value, label, size = "default" }: CountdownUnitProps) {
  const padded = String(value).padStart(2, "0");
  const tens = padded[0];
  const ones = padded[1];
  const s = sizeClasses[size];

  return (
    <div
      className={`flex flex-col ${s.container} items-start justify-center`}
      aria-label={`${padded} ${label.toLowerCase()}`}
    >
      <div className={`flex ${s.digitRow}`}>
        <DigitBox digit={tens} size={size} />
        <DigitBox digit={ones} size={size} />
      </div>
      <span className={`font-[family-name:var(--font-montserrat)] ${s.label} font-bold text-white`}>
        {label}
      </span>
    </div>
  );
}
