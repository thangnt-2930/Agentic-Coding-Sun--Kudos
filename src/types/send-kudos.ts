import type { Hashtag, UserSummary } from "./live-board";

export type TitleSuggestion = {
  title: string;
  usageCount: number;
};

export type UploadedImage = {
  id: string;
  url: string;
  uploading: boolean;
  error: string | null;
};

export type SendKudosFormState = {
  recipientId: string | null;
  recipient: UserSummary | null;
  title: string;
  message: string;
  hashtags: Hashtag[];
  images: UploadedImage[];
  mentions: string[];
  anonymous: boolean;
  isSubmitting: boolean;
  isDirty: boolean;
  errors: Partial<Record<keyof SendKudosFormState | "form", string>>;
};

export type SendKudosAction =
  | { type: "set-recipient"; user: UserSummary | null }
  | { type: "set-title"; value: string }
  | { type: "set-message"; value: string; mentions?: string[] }
  | { type: "add-hashtag"; hashtag: Hashtag }
  | { type: "remove-hashtag"; id: string }
  | { type: "add-image"; image: UploadedImage }
  | { type: "update-image"; id: string; patch: Partial<UploadedImage> }
  | { type: "remove-image"; id: string }
  | { type: "set-anonymous"; value: boolean }
  | { type: "submit-start" }
  | { type: "submit-success" }
  | { type: "submit-error"; errors: SendKudosFormState["errors"] }
  | { type: "reset" };

export const initialFormState: SendKudosFormState = {
  recipientId: null,
  recipient: null,
  title: "",
  message: "",
  hashtags: [],
  images: [],
  mentions: [],
  anonymous: false,
  isSubmitting: false,
  isDirty: false,
  errors: {},
};
