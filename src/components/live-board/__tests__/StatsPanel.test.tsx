import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatsPanel } from "../StatsPanel";
import type { UserStats } from "@/types/live-board";

const mockStats: UserStats = {
  kudosReceived: 25,
  kudosSent: 12,
  heartsReceived: 48,
  secretBoxOpened: 3,
  secretBoxUnopened: 2,
};

const mockLabels = {
  kudosReceived: "Số Kudos bạn nhận được:",
  kudosSent: "Số Kudos bạn đã gửi:",
  heartsReceived: "Số tim bạn nhận được:",
  secretBoxOpened: "Số Secret Box bạn đã mở:",
  secretBoxUnopened: "Số Secret Box chưa mở:",
};

describe("StatsPanel", () => {
  it("renders all 5 stat labels", () => {
    render(<StatsPanel stats={mockStats} labels={mockLabels} />);
    expect(screen.getByText("Số Kudos bạn nhận được:")).toBeInTheDocument();
    expect(screen.getByText("Số Kudos bạn đã gửi:")).toBeInTheDocument();
    expect(screen.getByText("Số tim bạn nhận được:")).toBeInTheDocument();
    expect(screen.getByText("Số Secret Box bạn đã mở:")).toBeInTheDocument();
    expect(screen.getByText("Số Secret Box chưa mở:")).toBeInTheDocument();
  });

  it("renders all 5 stat values", () => {
    render(<StatsPanel stats={mockStats} labels={mockLabels} />);
    expect(screen.getByText("25")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("48")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });
});
