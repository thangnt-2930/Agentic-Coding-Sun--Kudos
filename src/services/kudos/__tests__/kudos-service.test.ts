import { describe, it, expect, vi, beforeEach } from "vitest";

const mockSelect = vi.fn();
const mockInsert = vi.fn();
const mockFrom = vi.fn(() => ({
  select: mockSelect,
  insert: mockInsert,
})) as unknown as ReturnType<typeof vi.fn> & ((table: string) => unknown);

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn(() => ({
    from: mockFrom,
  })),
}));

describe("kudos-service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("listKudos", () => {
    it("should return paginated kudos with populated sender/receiver", async () => {
      const { listKudos } = await import("@/services/kudos/kudos-service");

      const mockKudosData = [
        {
          id: "k1",
          message: "Thank you!",
          images: [],
          created_at: "2026-04-13T10:00:00Z",
          sender_id: "u1",
          receiver_id: "u2",
          sender: { id: "u1", name: "Alice", avatar_url: "", department: "CECV2", star_count: 100, hero_title: null },
          receiver: { id: "u2", name: "Bob", avatar_url: "", department: "D5", star_count: 50, hero_title: "New Hero" },
          hashtags: [{ hashtag: { name: "Dedicated" } }],
          hearts: [{ count: 5 }],
        },
      ];

      mockSelect.mockReturnValue({
        order: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue({ data: mockKudosData, error: null }),
        }),
      });

      mockFrom.mockImplementation((table: string) => {
        if (table === "hearts") {
          return {
            select: vi.fn().mockReturnValue({
              eq: vi.fn().mockReturnValue({
                in: vi.fn().mockResolvedValue({ data: [] }),
              }),
            }),
          };
        }
        return { select: mockSelect, insert: mockInsert };
      });

      const result = await listKudos({ limit: 10 }, "current-user");

      expect(result.error).toBeNull();
      expect(result.data).toBeDefined();
      expect(result.data!.data).toHaveLength(1);
      expect(result.data!.data[0].sender.name).toBe("Alice");
      expect(result.data!.data[0].receiver.name).toBe("Bob");
      expect(result.data!.data[0].hashtags).toEqual(["Dedicated"]);
      expect(result.data!.data[0].heartCount).toBe(5);
    });
  });

  describe("createKudos", () => {
    it("should create a kudos with hashtags", async () => {
      const { createKudos } = await import("@/services/kudos/kudos-service");

      mockFrom.mockImplementation((table: string) => {
        if (table === "kudos") {
          return {
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({ data: { id: "new-k1" }, error: null }),
              }),
            }),
          };
        }
        if (table === "kudos_hashtags") {
          return {
            insert: vi.fn().mockResolvedValue({ error: null }),
          };
        }
        return { select: mockSelect };
      });

      const result = await createKudos(
        {
          receiverId: "u2",
          title: "Great teammate",
          message: "Great work!",
          hashtags: ["h1"],
          images: [],
          mentions: [],
          anonymous: false,
        },
        "u1",
      );

      expect(result.error).toBeNull();
      expect(result.data).toEqual({ id: "new-k1" });
    });
  });
});
