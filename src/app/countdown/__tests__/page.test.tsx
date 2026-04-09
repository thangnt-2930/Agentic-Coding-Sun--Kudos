import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

vi.mock("@/hooks/use-countdown", () => ({
  useCountdown: vi.fn(),
}));

import CountdownPage from "../page";
import { useCountdown } from "@/hooks/use-countdown";

const mockUseCountdown = vi.mocked(useCountdown);

describe("CountdownPage", () => {
  it("renders title and timer when event date is set", () => {
    mockUseCountdown.mockReturnValue({
      days: 5,
      hours: 12,
      minutes: 30,
      seconds: 45,
      isExpired: false,
      isMissing: false,
    });

    render(<CountdownPage />);

    expect(screen.getByText("Sự kiện sẽ bắt đầu sau")).toBeInTheDocument();
    expect(screen.getByText("DAYS")).toBeInTheDocument();
    expect(screen.getByText("HOURS")).toBeInTheDocument();
    expect(screen.getByText("MINUTES")).toBeInTheDocument();
    expect(screen.getByText("SECONDS")).toBeInTheDocument();
  });

  it("shows Coming Soon when env var is missing", () => {
    mockUseCountdown.mockReturnValue({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: false,
      isMissing: true,
    });

    render(<CountdownPage />);

    expect(screen.getByText("Coming Soon")).toBeInTheDocument();
    expect(screen.queryByText("DAYS")).not.toBeInTheDocument();
  });

  it("has decorative images marked aria-hidden", () => {
    mockUseCountdown.mockReturnValue({
      days: 1,
      hours: 2,
      minutes: 3,
      seconds: 15,
      isExpired: false,
      isMissing: false,
    });

    const { container } = render(<CountdownPage />);
    const hiddenElements = container.querySelectorAll("[aria-hidden='true']");
    expect(hiddenElements.length).toBeGreaterThanOrEqual(2);
  });
});
