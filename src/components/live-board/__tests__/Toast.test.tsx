import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Toast } from "../Toast";

describe("Toast", () => {
  it("renders the message", () => {
    render(<Toast message="Link copied!" onDismiss={vi.fn()} />);
    expect(screen.getByText("Link copied!")).toBeInTheDocument();
  });

  it("has aria-live=polite for accessibility", () => {
    render(<Toast message="Copied" onDismiss={vi.fn()} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
  });
});
