import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { KudosInputBar } from "../KudosInputBar";

describe("KudosInputBar", () => {
  it("renders placeholder text", () => {
    render(<KudosInputBar placeholder="Send a thank you..." />);
    expect(screen.getByText("Send a thank you...")).toBeInTheDocument();
  });

  it("fires onClick when clicked", () => {
    const onClick = vi.fn();
    render(<KudosInputBar placeholder="Send..." onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders as a button element", () => {
    render(<KudosInputBar placeholder="Send..." />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });
});
