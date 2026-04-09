import { CountdownUnit } from "@/components/countdown/CountdownUnit";

interface CountdownTimerProps {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer({ days, hours, minutes, seconds }: CountdownTimerProps) {
  return (
    <div className="flex gap-4 sm:gap-8 lg:gap-[60px] items-center" aria-live="polite">
      <CountdownUnit value={days} label="DAYS" />
      <CountdownUnit value={hours} label="HOURS" />
      <CountdownUnit value={minutes} label="MINUTES" />
      <CountdownUnit value={seconds} label="SECONDS" />
    </div>
  );
}
