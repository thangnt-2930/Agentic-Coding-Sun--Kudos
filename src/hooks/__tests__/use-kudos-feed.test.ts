import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useKudosFeed } from "../use-kudos-feed";
import type { KudosPost } from "@/types/live-board";

const mockUser = { id: "u1", name: "Alice", avatarUrl: "", department: "D5", starCount: 100, heroTitle: null };

const mockKudos: KudosPost[] = [
  {
    id: "k1", senderId: "u1", receiverId: "u2",
    sender: mockUser, receiver: { ...mockUser, id: "u2", name: "Bob" },
    title: "Great work", message: "Thanks!", hashtags: [], images: [],
    mentions: [], anonymous: false,
    heartCount: 5, isLikedByCurrentUser: false, createdAt: "2026-04-13T10:00:00Z",
  },
];

describe("useKudosFeed", () => {
  it("initializes with provided kudos", () => {
    const { result } = renderHook(() => useKudosFeed({ initialKudos: mockKudos }));
    expect(result.current.kudos).toHaveLength(1);
    expect(result.current.kudos[0].id).toBe("k1");
  });

  it("starts with no active filter", () => {
    const { result } = renderHook(() => useKudosFeed({ initialKudos: mockKudos }));
    expect(result.current.activeFilter).toBeNull();
  });

  it("prepends new kudos", () => {
    const { result } = renderHook(() => useKudosFeed({ initialKudos: mockKudos }));
    const newKudos: KudosPost = {
      ...mockKudos[0],
      id: "k2",
      message: "New!",
    };
    act(() => result.current.prependKudos(newKudos));
    expect(result.current.kudos).toHaveLength(2);
    expect(result.current.kudos[0].id).toBe("k2");
  });
});
