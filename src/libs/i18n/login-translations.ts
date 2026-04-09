export type Locale = "vi" | "en";

export type LoginTranslations = {
  heroLine1: string;
  heroLine2: string;
  loginButton: string;
  loginButtonLoading: string;
  footerCopyright: string;
  authError: string;
};

export const loginTranslations: Record<Locale, LoginTranslations> = {
  vi: {
    heroLine1: "Bắt đầu hành trình của bạn cùng SAA 2025.",
    heroLine2: "Đăng nhập để khám phá!",
    loginButton: "LOGIN With Google",
    loginButtonLoading: "Đang đăng nhập...",
    footerCopyright: "Bản quyền thuộc về Sun* © 2025",
    authError: "Xác thực thất bại. Vui lòng thử lại.",
  },
  en: {
    heroLine1: "Start your journey with SAA 2025.",
    heroLine2: "Log in to explore!",
    loginButton: "LOGIN With Google",
    loginButtonLoading: "Logging in...",
    footerCopyright: "Copyright Sun* © 2025",
    authError: "Authentication failed. Please try again.",
  },
};
