import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { CountdownTimer } from "../CountdownTimer";

describe("CountdownTimer", () => {
  it("renders 4 units with correct labels", () => {
    render(<CountdownTimer days={5} hours={12} minutes={30} seconds={45} />);

    expect(screen.getByText("DAYS")).toBeInTheDocument();
    expect(screen.getByText("HOURS")).toBeInTheDocument();
    expect(screen.getByText("MINUTES")).toBeInTheDocument();
    expect(screen.getByText("SECONDS")).toBeInTheDocument();
  });

  it("displays padded digits (05 not 5)", () => {
    render(<CountdownTimer days={5} hours={3} minutes={9} seconds={7} />);

    expect(screen.getByLabelText("05 days")).toBeInTheDocument();
    expect(screen.getByLabelText("03 hours")).toBeInTheDocument();
    expect(screen.getByLabelText("09 minutes")).toBeInTheDocument();
    expect(screen.getByLabelText("07 seconds")).toBeInTheDocument();
  });

  it("has aria-live=polite on container", () => {
    const { container } = render(
      <CountdownTimer days={0} hours={0} minutes={0} seconds={0} />
    );

    const liveRegion = container.querySelector("[aria-live='polite']");
    expect(liveRegion).toBeInTheDocument();
  });

  it("shows 00 for zero values", () => {
    render(<CountdownTimer days={0} hours={0} minutes={0} seconds={0} />);

    expect(screen.getByLabelText("00 days")).toBeInTheDocument();
    expect(screen.getByLabelText("00 hours")).toBeInTheDocument();
    expect(screen.getByLabelText("00 minutes")).toBeInTheDocument();
    expect(screen.getByLabelText("00 seconds")).toBeInTheDocument();
  });
});
