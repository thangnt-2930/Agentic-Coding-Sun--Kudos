import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useCountdown } from "../use-countdown";

describe("useCountdown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-09T10:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns correct days, hours, minutes, seconds for a future date", () => {
    const { result } = renderHook(() =>
      useCountdown("2026-04-12T10:00:00Z")
    );

    expect(result.current.days).toBe(3);
    expect(result.current.hours).toBe(0);
    expect(result.current.minutes).toBe(0);
    expect(result.current.seconds).toBe(0);
    expect(result.current.isExpired).toBe(false);
  });

  it("returns isExpired: true for a past date", () => {
    const { result } = renderHook(() =>
      useCountdown("2026-04-08T10:00:00Z")
    );

    expect(result.current.isExpired).toBe(true);
    expect(result.current.days).toBe(0);
    expect(result.current.hours).toBe(0);
    expect(result.current.minutes).toBe(0);
    expect(result.current.seconds).toBe(0);
  });

  it("returns isMissing: true for undefined targetDate", () => {
    const { result } = renderHook(() => useCountdown(undefined));

    expect(result.current.isMissing).toBe(true);
    expect(result.current.isExpired).toBe(false);
  });

  it("updates values when interval ticks", () => {
    const { result } = renderHook(() =>
      useCountdown("2026-04-09T10:02:00Z")
    );

    expect(result.current.minutes).toBe(2);

    act(() => {
      vi.advanceTimersByTime(60_000);
    });

    expect(result.current.minutes).toBe(1);
  });

  it("cleans up interval on unmount", () => {
    const clearIntervalSpy = vi.spyOn(global, "clearInterval");
    const { unmount } = renderHook(() =>
      useCountdown("2026-04-12T10:00:00Z")
    );

    unmount();
    expect(clearIntervalSpy).toHaveBeenCalled();
    clearIntervalSpy.mockRestore();
  });
});
