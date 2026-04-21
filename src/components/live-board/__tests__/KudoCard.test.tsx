import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { KudoCard } from "../KudoCard";
import type { KudosPost } from "@/types/live-board";

const mockKudos: KudosPost = {
  id: "k1",
  senderId: "u1",
  receiverId: "u2",
  sender: { id: "u1", name: "Alice Nguyen", avatarUrl: "", department: "CECV2", starCount: 1000, heroTitle: null },
  receiver: { id: "u2", name: "Bob Tran", avatarUrl: "", department: "D5", starCount: 500, heroTitle: "New Hero" },
  title: "Người đồng đội tuyệt vời",
  message: "Cảm ơn bạn rất nhiều vì sự hỗ trợ tuyệt vời!",
  hashtags: ["Dedicated", "Inspiring"],
  images: [],
  mentions: [],
  anonymous: false,
  heartCount: 10,
  isLikedByCurrentUser: false,
  createdAt: "2026-04-13T10:00:00Z",
};

describe("KudoCard", () => {
  it("renders sender and receiver names", () => {
    render(<KudoCard kudos={mockKudos} />);
    expect(screen.getByText("Alice Nguyen")).toBeInTheDocument();
    expect(screen.getByText("Bob Tran")).toBeInTheDocument();
  });

  it("renders message content", () => {
    render(<KudoCard kudos={mockKudos} />);
    expect(screen.getByText(/Cảm ơn bạn rất nhiều/)).toBeInTheDocument();
  });

  it("renders hashtags", () => {
    render(<KudoCard kudos={mockKudos} />);
    expect(screen.getByText("#Dedicated")).toBeInTheDocument();
    expect(screen.getByText("#Inspiring")).toBeInTheDocument();
  });

  it("renders heart count", () => {
    render(<KudoCard kudos={mockKudos} />);
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("renders timestamp", () => {
    render(<KudoCard kudos={mockKudos} />);
    // Timestamp format: HH:mm - MM/DD/YYYY (timezone-dependent)
    const timeEl = screen.getByRole("article").querySelector("time");
    expect(timeEl).toBeInTheDocument();
    expect(timeEl?.getAttribute("datetime")).toBe("2026-04-13T10:00:00Z");
  });

  it("renders Copy Link text", () => {
    render(<KudoCard kudos={mockKudos} />);
    expect(screen.getByText("Copy Link")).toBeInTheDocument();
  });
});
