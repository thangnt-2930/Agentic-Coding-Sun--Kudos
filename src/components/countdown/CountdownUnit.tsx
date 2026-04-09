import { DigitBox } from "@/components/countdown/DigitBox";

interface CountdownUnitProps {
  value: number;
  label: string;
}

export function CountdownUnit({ value, label }: CountdownUnitProps) {
  const padded = String(value).padStart(2, "0");
  const tens = padded[0];
  const ones = padded[1];

  return (
    <div
      className="flex flex-col gap-3 sm:gap-4 lg:gap-[21px] w-auto lg:w-[175px] h-auto lg:h-[192px] items-start justify-center"
      aria-label={`${padded} ${label.toLowerCase()}`}
    >
      {/* Digit row */}
      <div className="flex gap-3 sm:gap-4 lg:gap-[21px]">
        <DigitBox digit={tens} />
        <DigitBox digit={ones} />
      </div>
      {/* Label */}
      <span className="font-[family-name:var(--font-montserrat)] text-sm sm:text-2xl lg:text-4xl font-bold leading-5 sm:leading-8 lg:leading-[48px] text-white">
        {label}
      </span>
    </div>
  );
}
