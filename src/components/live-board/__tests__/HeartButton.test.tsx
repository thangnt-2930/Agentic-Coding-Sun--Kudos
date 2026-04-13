import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HeartButton } from "../HeartButton";

describe("HeartButton", () => {
  it("renders heart count", () => {
    render(<HeartButton liked={false} count={10} onToggle={vi.fn()} />);
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("has aria-pressed=false when not liked", () => {
    render(<HeartButton liked={false} count={5} onToggle={vi.fn()} />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
  });

  it("has aria-pressed=true when liked", () => {
    render(<HeartButton liked={true} count={5} onToggle={vi.fn()} />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("calls onToggle when clicked", () => {
    const onToggle = vi.fn();
    render(<HeartButton liked={false} count={5} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
