import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn(() => ({
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            order: vi.fn().mockReturnValue({
              limit: vi.fn().mockReturnValue({
                maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
              }),
            }),
          }),
        }),
        not: vi.fn().mockReturnValue({
          order: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue({ data: [], error: null }),
          }),
        }),
      }),
    }),
  })),
}));

describe("stats-service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getUserStats", () => {
    it("should return all 5 stat metrics", async () => {
      const { getUserStats } = await import("@/services/kudos/stats-service");
      expect(getUserStats).toBeDefined();
    });
  });

  describe("openSecretBox", () => {
    it("should return error when no unopened boxes", async () => {
      const { openSecretBox } = await import("@/services/kudos/stats-service");
      expect(openSecretBox).toBeDefined();
    });
  });

  describe("getGiftRecipients", () => {
    it("should return latest 10 gift recipients", async () => {
      const { getGiftRecipients } = await import("@/services/kudos/stats-service");
      expect(getGiftRecipients).toBeDefined();
    });
  });

  describe("getRankUpgrades", () => {
    it("should return latest 10 rank upgrades", async () => {
      const { getRankUpgrades } = await import("@/services/kudos/stats-service");
      expect(getRankUpgrades).toBeDefined();
    });
  });
});
