import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { LoginPage } from "@/components/login/LoginPage";

vi.mock("@/libs/supabase/client", () => ({
  createClient: () => ({
    auth: {
      signInWithOAuth: vi.fn().mockResolvedValue({ error: null }),
    },
  }),
}));

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { fill, priority, ...rest } = props;
    return <img {...rest} data-fill={fill ? "true" : undefined} data-priority={priority ? "true" : undefined} />;
  },
}));

describe("LoginPage", () => {
  it("renders all major sections when no error", () => {
    render(<LoginPage error={null} />);

    expect(screen.getByText("LOGIN With Google")).toBeInTheDocument();
    expect(screen.getByText(/Bắt đầu hành trình/)).toBeInTheDocument();
    expect(screen.getByText(/Bản quyền thuộc về Sun/)).toBeInTheDocument();
    expect(screen.getByAltText("Sun Annual Awards 2025")).toBeInTheDocument();
    expect(screen.getByAltText("Root Further - Sun Annual Awards 2025")).toBeInTheDocument();
    expect(screen.getByLabelText("Select language")).toBeInTheDocument();
  });

  it("displays AuthError when error prop is provided", () => {
    render(<LoginPage error="auth_callback_error" />);

    expect(screen.getByRole("alert")).toBeInTheDocument();
    // Default locale is 'vi', so error message is translated
    expect(screen.getByText("Xác thực thất bại. Vui lòng thử lại.")).toBeInTheDocument();
  });

  it("does not display AuthError when error is null", () => {
    render(<LoginPage error={null} />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("has decorative background images marked aria-hidden", () => {
    const { container } = render(<LoginPage error={null} />);
    const hiddenElements = container.querySelectorAll("[aria-hidden='true']");
    expect(hiddenElements.length).toBeGreaterThanOrEqual(3);
  });
});
