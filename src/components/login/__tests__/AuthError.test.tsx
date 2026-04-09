import { render, screen, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { AuthError } from "../AuthError";

describe("AuthError", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders error message when error prop is provided", () => {
    render(<AuthError error="Something went wrong" />);
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("does not render when error is null", () => {
    const { container } = render(<AuthError error={null} />);
    expect(container.firstChild).toBeNull();
  });

  it("has role=alert and aria-live=polite", () => {
    render(<AuthError error="Error occurred" />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveAttribute("aria-live", "polite");
  });

  it("auto-dismisses after 5 seconds", () => {
    render(<AuthError error="Temporary error" />);
    expect(screen.getByText("Temporary error")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.queryByText("Temporary error")).not.toBeInTheDocument();
  });

  it("calls onDismiss callback when auto-dismissed", () => {
    const onDismiss = vi.fn();
    render(<AuthError error="Error" onDismiss={onDismiss} />);

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(onDismiss).toHaveBeenCalled();
  });
});
