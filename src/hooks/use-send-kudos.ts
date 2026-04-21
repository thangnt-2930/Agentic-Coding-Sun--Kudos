"use client";

import type { Dispatch } from "react";
import type { KudosPost } from "@/types/live-board";
import type { SendKudosAction, SendKudosFormState } from "@/types/send-kudos";

interface UseSendKudosArgs {
  state: SendKudosFormState;
  dispatch: Dispatch<SendKudosAction>;
  currentUserId: string;
  onSuccess: (kudo: KudosPost) => void;
  onClose: () => void;
}

interface CreateKudosResponse {
  id: string;
}

async function fetchCreatedKudo(id: string): Promise<KudosPost | null> {
  const res = await fetch(`/api/kudos?limit=50`);
  if (!res.ok) return null;
  const body = (await res.json()) as { data?: KudosPost[] };
  const list = body?.data ?? [];
  return list.find((k) => k.id === id) ?? null;
}

export function useSendKudos({
  state,
  dispatch,
  currentUserId,
  onSuccess,
  onClose,
}: UseSendKudosArgs) {
  return async function submit(): Promise<void> {
    if (!state.recipientId) return;
    if (state.recipientId === currentUserId) return;

    dispatch({ type: "submit-start" });

    const payload = {
      receiverId: state.recipientId,
      title: state.title.trim(),
      message: state.message,
      hashtags: state.hashtags.map((h) => h.id),
      images: state.images.filter((i) => !i.error && !i.uploading).map((i) => i.url),
      mentions: state.mentions,
      anonymous: state.anonymous,
    };

    let response: Response;
    try {
      response = await fetch("/api/kudos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      dispatch({
        type: "submit-error",
        errors: { form: "Không thể kết nối. Vui lòng thử lại." },
      });
      return;
    }

    if (response.status === 401) {
      dispatch({ type: "submit-error", errors: { form: "Phiên đăng nhập hết hạn." } });
      window.location.href = "/login";
      return;
    }

    if (response.status === 400) {
      const errBody = (await response.json().catch(() => null)) as { error?: { fieldErrors?: Record<string, string[]> } } | null;
      const fieldErrors = errBody?.error?.fieldErrors ?? {};
      const mapped: SendKudosFormState["errors"] = {};
      if (fieldErrors.title?.[0]) mapped.title = fieldErrors.title[0];
      if (fieldErrors.message?.[0]) mapped.message = fieldErrors.message[0];
      if (fieldErrors.hashtags?.[0]) mapped.hashtags = fieldErrors.hashtags[0];
      if (fieldErrors.receiverId?.[0]) mapped.recipientId = fieldErrors.receiverId[0];
      if (Object.keys(mapped).length === 0) mapped.form = "Dữ liệu không hợp lệ";
      dispatch({ type: "submit-error", errors: mapped });
      return;
    }

    if (!response.ok) {
      dispatch({
        type: "submit-error",
        errors: { form: "Có lỗi xảy ra, vui lòng thử lại." },
      });
      return;
    }

    const body = (await response.json()) as CreateKudosResponse;
    const kudo = await fetchCreatedKudo(body.id);

    dispatch({ type: "submit-success" });
    if (kudo) onSuccess(kudo);
    onClose();
  };
}
