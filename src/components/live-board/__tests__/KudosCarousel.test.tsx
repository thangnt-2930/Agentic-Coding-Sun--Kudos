import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { KudosCarousel } from "../KudosCarousel";
import type { KudosPost } from "@/types/live-board";

const mockUser = { id: "u1", name: "Alice", avatarUrl: "", department: "D5", starCount: 100, heroTitle: null };

const mockKudos: KudosPost[] = [
  {
    id: "k1", senderId: "u1", receiverId: "u2",
    sender: mockUser, receiver: { ...mockUser, id: "u2", name: "Bob" },
    title: "Title 1", message: "Thank you card 1!", hashtags: [], images: [],
    mentions: [], anonymous: false,
    heartCount: 5, isLikedByCurrentUser: false, createdAt: "2026-04-13T10:00:00Z",
  },
  {
    id: "k2", senderId: "u1", receiverId: "u2",
    sender: mockUser, receiver: { ...mockUser, id: "u2", name: "Bob" },
    title: "Title 2", message: "Thank you card 2!", hashtags: [], images: [],
    mentions: [], anonymous: false,
    heartCount: 10, isLikedByCurrentUser: true, createdAt: "2026-04-13T11:00:00Z",
  },
];

const touchHandlers = {
  onTouchStart: vi.fn(),
  onTouchMove: vi.fn(),
  onTouchEnd: vi.fn(),
};

describe("KudosCarousel", () => {
  it("renders the current card", () => {
    render(
      <KudosCarousel
        kudos={mockKudos} currentIndex={0}
        onPrev={vi.fn()} onNext={vi.fn()}
        isFirst={true} isLast={false}
        touchHandlers={touchHandlers}
      />,
    );
    expect(screen.getByText("Thank you card 1!")).toBeInTheDocument();
  });

  it("renders navigation arrows", () => {
    render(
      <KudosCarousel
        kudos={mockKudos} currentIndex={0}
        onPrev={vi.fn()} onNext={vi.fn()}
        isFirst={true} isLast={false}
        touchHandlers={touchHandlers}
      />,
    );
    expect(screen.getByLabelText("Previous kudos")).toBeDisabled();
    expect(screen.getByLabelText("Next kudos")).not.toBeDisabled();
  });

  it("calls onNext when forward arrow clicked", () => {
    const onNext = vi.fn();
    render(
      <KudosCarousel
        kudos={mockKudos} currentIndex={0}
        onPrev={vi.fn()} onNext={onNext}
        isFirst={true} isLast={false}
        touchHandlers={touchHandlers}
      />,
    );
    fireEvent.click(screen.getByLabelText("Next kudos"));
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("returns null for empty kudos", () => {
    const { container } = render(
      <KudosCarousel
        kudos={[]} currentIndex={0}
        onPrev={vi.fn()} onNext={vi.fn()}
        isFirst={true} isLast={true}
        touchHandlers={touchHandlers}
      />,
    );
    expect(container.innerHTML).toBe("");
  });
});
