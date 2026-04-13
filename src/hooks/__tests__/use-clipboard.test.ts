import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useClipboard } from "../use-clipboard";

describe("useClipboard", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("starts with toast hidden", () => {
    const { result } = renderHook(() => useClipboard());
    expect(result.current.showToast).toBe(false);
    expect(result.current.toastMessage).toBe("");
  });

  it("copies text and shows toast", async () => {
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    const { result } = renderHook(() => useClipboard());
    await act(async () => {
      await result.current.copy("https://example.com", "Copied!");
    });

    expect(result.current.showToast).toBe(true);
    expect(result.current.toastMessage).toBe("Copied!");
  });

  it("auto-dismisses after 2s", async () => {
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    const { result } = renderHook(() => useClipboard());
    await act(async () => {
      await result.current.copy("text", "Copied!");
    });

    expect(result.current.showToast).toBe(true);

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(result.current.showToast).toBe(false);
  });
});
