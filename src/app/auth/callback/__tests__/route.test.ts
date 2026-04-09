import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET } from "../route";

const mockExchangeCodeForSession = vi.fn();

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn().mockResolvedValue({
    auth: {
      exchangeCodeForSession: (...args: unknown[]) =>
        mockExchangeCodeForSession(...args),
    },
  }),
}));

describe("GET /auth/callback", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirects to / on successful code exchange", async () => {
    mockExchangeCodeForSession.mockResolvedValue({ error: null });

    const request = new Request("http://localhost:3000/auth/callback?code=valid_code");
    const response = await GET(request);

    expect(mockExchangeCodeForSession).toHaveBeenCalledWith("valid_code");
    expect(response.status).toBe(307);
    expect(response.headers.get("Location")).toBe("http://localhost:3000/");
  });

  it("redirects to /login with error when code is missing", async () => {
    const request = new Request("http://localhost:3000/auth/callback");
    const response = await GET(request);

    expect(mockExchangeCodeForSession).not.toHaveBeenCalled();
    expect(response.status).toBe(307);
    expect(response.headers.get("Location")).toContain("/login?error=auth_callback_error");
  });

  it("redirects to /login with error when exchange fails", async () => {
    mockExchangeCodeForSession.mockResolvedValue({
      error: new Error("Invalid code"),
    });

    const request = new Request("http://localhost:3000/auth/callback?code=bad_code");
    const response = await GET(request);

    expect(response.status).toBe(307);
    expect(response.headers.get("Location")).toContain("/login?error=auth_callback_error");
  });
});
