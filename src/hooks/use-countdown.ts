"use client";

import { useState, useEffect } from "react";
import type { CountdownState } from "@/types/countdown";

interface UseCountdownResult extends CountdownState {
  isExpired: boolean;
  isMissing: boolean;
}

function calculateTimeRemaining(targetDate: Date): CountdownState {
  const now = Date.now();
  const diff = targetDate.getTime() - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export function useCountdown(targetDate: string | undefined): UseCountdownResult {
  const [state, setState] = useState<CountdownState>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);
  const isMissing = !targetDate;

  useEffect(() => {
    if (!targetDate) return;

    const target = new Date(targetDate);

    if (isNaN(target.getTime())) return;

    const update = () => {
      const remaining = calculateTimeRemaining(target);
      setState(remaining);

      if (remaining.days === 0 && remaining.hours === 0 && remaining.minutes === 0 && remaining.seconds === 0) {
        setIsExpired(true);
      }
    };

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return { ...state, isExpired, isMissing };
}
