import type { Hashtag, KudosPost, UserSummary } from "@/types/live-board";

let nextId = 1;
function uuid(): string {
  const n = (nextId++).toString(16).padStart(8, "0");
  return `${n.slice(0, 8)}-0000-4000-8000-${"0".repeat(12)}`;
}

export function userFactory(overrides: Partial<UserSummary> = {}): UserSummary {
  return {
    id: uuid(),
    name: "Test User",
    avatarUrl: "https://example.com/a.png",
    department: "Engineering",
    starCount: 0,
    heroTitle: null,
    ...overrides,
  };
}

export function hashtagFactory(overrides: Partial<Hashtag> = {}): Hashtag {
  return {
    id: uuid(),
    name: "teamwork",
    ...overrides,
  };
}

export function kudoFactory(overrides: Partial<KudosPost> = {}): KudosPost {
  const sender = userFactory({ name: "Sender" });
  const receiver = userFactory({ name: "Receiver" });
  return {
    id: uuid(),
    senderId: sender.id,
    receiverId: receiver.id,
    sender,
    receiver,
    title: "Người truyền động lực cho tôi",
    message: "<p>Cảm ơn bạn rất nhiều!</p>",
    hashtags: ["teamwork"],
    images: [],
    mentions: [],
    anonymous: false,
    heartCount: 0,
    isLikedByCurrentUser: false,
    createdAt: new Date("2026-01-01T00:00:00Z").toISOString(),
    ...overrides,
  };
}
