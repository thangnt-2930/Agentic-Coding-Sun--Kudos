import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LoginButton } from "../LoginButton";

const mockSignInWithOAuth = vi.fn().mockResolvedValue({ error: null });

vi.mock("@/libs/supabase/client", () => ({
  createClient: () => ({
    auth: {
      signInWithOAuth: mockSignInWithOAuth,
    },
  }),
}));

describe("LoginButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders with correct text and Google icon", () => {
    render(<LoginButton />);
    expect(screen.getByText("LOGIN With Google")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /login with google/i })).toBeInTheDocument();
  });

  it("calls signInWithOAuth with google provider on click", async () => {
    render(<LoginButton />);
    fireEvent.click(screen.getByRole("button"));

    expect(mockSignInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: expect.stringContaining("/auth/callback"),
      },
    });
  });

  it("shows loading state on click", async () => {
    mockSignInWithOAuth.mockReturnValue(new Promise(() => {}));
    render(<LoginButton />);
    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByText("Logging in...")).toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });

  it("has correct ARIA attributes", () => {
    render(<LoginButton />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label", "Login with Google");
    expect(button).toHaveAttribute("aria-busy", "false");
    expect(button).not.toBeDisabled();
  });
});
