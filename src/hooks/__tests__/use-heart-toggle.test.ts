import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useHeartToggle } from "../use-heart-toggle";

describe("useHeartToggle", () => {
  it("starts with initial state", () => {
    const initial = new Map([["k1", { liked: false, count: 5 }]]);
    const { result } = renderHook(() => useHeartToggle(initial));
    expect(result.current.isLiked("k1")).toBe(false);
    expect(result.current.heartCount("k1")).toBe(5);
  });

  it("toggles liked state optimistically", () => {
    const initial = new Map([["k1", { liked: false, count: 5 }]]);
    const { result } = renderHook(() => useHeartToggle(initial));
    act(() => result.current.toggleHeart("k1"));
    expect(result.current.isLiked("k1")).toBe(true);
    expect(result.current.heartCount("k1")).toBe(6);
  });

  it("toggles back to unliked", () => {
    const initial = new Map([["k1", { liked: true, count: 10 }]]);
    const { result } = renderHook(() => useHeartToggle(initial));
    act(() => result.current.toggleHeart("k1"));
    expect(result.current.isLiked("k1")).toBe(false);
    expect(result.current.heartCount("k1")).toBe(9);
  });

  it("returns 0 for unknown kudos", () => {
    const { result } = renderHook(() => useHeartToggle(new Map()));
    expect(result.current.isLiked("unknown")).toBe(false);
    expect(result.current.heartCount("unknown")).toBe(0);
  });
});
