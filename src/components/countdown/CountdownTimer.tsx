import { CountdownUnit } from "@/components/countdown/CountdownUnit";

interface CountdownTimerProps {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  size?: "default" | "small";
  showSeconds?: boolean;
}

const gapClasses = {
  default: "gap-4 sm:gap-8 lg:gap-[60px]",
  small: "gap-3 sm:gap-5 lg:gap-[40px]",
};

export function CountdownTimer({
  days,
  hours,
  minutes,
  seconds,
  size = "default",
  showSeconds = true,
}: CountdownTimerProps) {
  return (
    <div className={`flex ${gapClasses[size]} items-center`} aria-live="polite">
      <CountdownUnit value={days} label="DAYS" size={size} />
      <CountdownUnit value={hours} label="HOURS" size={size} />
      <CountdownUnit value={minutes} label="MINUTES" size={size} />
      {showSeconds && (
        <CountdownUnit value={seconds} label="SECONDS" size={size} />
      )}
    </div>
  );
}
