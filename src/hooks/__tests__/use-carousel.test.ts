import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCarousel } from "../use-carousel";

describe("useCarousel", () => {
  it("starts at initial index 0", () => {
    const { result } = renderHook(() => useCarousel({ total: 5 }));
    expect(result.current.currentIndex).toBe(0);
    expect(result.current.isFirst).toBe(true);
    expect(result.current.isLast).toBe(false);
  });

  it("advances to next on next()", () => {
    const { result } = renderHook(() => useCarousel({ total: 5 }));
    act(() => result.current.next());
    expect(result.current.currentIndex).toBe(1);
    expect(result.current.isFirst).toBe(false);
  });

  it("goes back on prev()", () => {
    const { result } = renderHook(() => useCarousel({ total: 5, initialIndex: 2 }));
    act(() => result.current.prev());
    expect(result.current.currentIndex).toBe(1);
  });

  it("disables back on first card", () => {
    const { result } = renderHook(() => useCarousel({ total: 5 }));
    expect(result.current.isFirst).toBe(true);
    act(() => result.current.prev());
    expect(result.current.currentIndex).toBe(0);
  });

  it("disables forward on last card", () => {
    const { result } = renderHook(() => useCarousel({ total: 3, initialIndex: 2 }));
    expect(result.current.isLast).toBe(true);
    act(() => result.current.next());
    expect(result.current.currentIndex).toBe(2);
  });

  it("resets to 0", () => {
    const { result } = renderHook(() => useCarousel({ total: 5, initialIndex: 3 }));
    act(() => result.current.reset());
    expect(result.current.currentIndex).toBe(0);
  });

  it("goTo navigates to specific index", () => {
    const { result } = renderHook(() => useCarousel({ total: 5 }));
    act(() => result.current.goTo(3));
    expect(result.current.currentIndex).toBe(3);
  });

  it("provides touch handlers", () => {
    const { result } = renderHook(() => useCarousel({ total: 5 }));
    expect(result.current.touchHandlers).toBeDefined();
    expect(typeof result.current.touchHandlers.onTouchStart).toBe("function");
    expect(typeof result.current.touchHandlers.onTouchMove).toBe("function");
    expect(typeof result.current.touchHandlers.onTouchEnd).toBe("function");
  });
});
