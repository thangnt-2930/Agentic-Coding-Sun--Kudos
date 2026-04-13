import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SpotlightBoard } from "../SpotlightBoard";
import type { SpotlightData } from "@/types/live-board";

const mockData: SpotlightData = {
  totalKudos: 388,
  recipients: [
    { userId: "u1", name: "Alice Nguyen", kudosCount: 20 },
    { userId: "u2", name: "Bob Tran", kudosCount: 15 },
    { userId: "u3", name: "Charlie Le", kudosCount: 10 },
  ],
};

describe("SpotlightBoard", () => {
  it("renders the total kudos count", () => {
    render(<SpotlightBoard data={mockData} kudosLabel="KUDOS" searchPlaceholder="Search" />);
    expect(screen.getByText("388 KUDOS")).toBeInTheDocument();
  });

  it("renders search input with placeholder", () => {
    render(<SpotlightBoard data={mockData} kudosLabel="KUDOS" searchPlaceholder="Tìm kiếm" />);
    expect(screen.getByPlaceholderText("Tìm kiếm")).toBeInTheDocument();
  });

  it("has spotlight board aria label", () => {
    render(<SpotlightBoard data={mockData} kudosLabel="KUDOS" searchPlaceholder="Search" />);
    expect(screen.getByLabelText("Kudos Spotlight Board")).toBeInTheDocument();
  });
});
