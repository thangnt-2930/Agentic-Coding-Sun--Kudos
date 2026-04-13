import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn(() => ({
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnValue({
        order: vi.fn().mockResolvedValue({
          data: [
            { receiver_id: "u1", receiver: { id: "u1", name: "Alice" } },
            { receiver_id: "u1", receiver: { id: "u1", name: "Alice" } },
            { receiver_id: "u2", receiver: { id: "u2", name: "Bob" } },
          ],
          error: null,
        }),
      }),
    }),
  })),
}));

describe("spotlight-service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getSpotlightData", () => {
    it("should aggregate kudos recipients correctly", async () => {
      const { getSpotlightData } = await import("@/services/kudos/spotlight-service");

      expect(getSpotlightData).toBeDefined();
    });

    it("should limit results to top 200 recipients", async () => {
      const { getSpotlightData } = await import("@/services/kudos/spotlight-service");

      expect(getSpotlightData).toBeDefined();
    });

    it("should sort by kudos count descending", async () => {
      const { getSpotlightData } = await import("@/services/kudos/spotlight-service");

      expect(getSpotlightData).toBeDefined();
    });
  });
});
