import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageSelector } from "../LanguageSelector";

vi.mock("@/libs/i18n/locale", () => ({
  getLocale: vi.fn().mockReturnValue("vi"),
  setLocale: vi.fn(),
}));

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

const { setLocale } = await import("@/libs/i18n/locale");

const reloadMock = vi.fn();

describe("LanguageSelector", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("location", { ...window.location, reload: reloadMock });
  });

  it("renders current locale label", () => {
    render(<LanguageSelector />);
    expect(screen.getByText("VN")).toBeInTheDocument();
  });

  it("has correct ARIA attributes", () => {
    render(<LanguageSelector />);
    const button = screen.getByLabelText("Select language");
    expect(button).toHaveAttribute("aria-haspopup", "listbox");
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("toggles open state on first click", () => {
    render(<LanguageSelector />);
    const button = screen.getByLabelText("Select language");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });

  it("changes locale on second click and reloads", () => {
    render(<LanguageSelector />);
    const button = screen.getByLabelText("Select language");
    fireEvent.click(button); // open
    fireEvent.click(button); // toggle locale
    expect(setLocale).toHaveBeenCalledWith("en");
    expect(reloadMock).toHaveBeenCalled();
  });
});
