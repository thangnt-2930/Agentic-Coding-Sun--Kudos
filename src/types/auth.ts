export type AuthErrorInfo = {
  message: string;
  code: string;
};

export type LoginState = "idle" | "loading" | "error";

export type AuthCallbackSearchParams = {
  code?: string;
  error?: string;
};
