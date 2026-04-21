"use client";

import { useReducer, type FormEvent } from "react";
import { useSendKudos } from "@/hooks/use-send-kudos";
import { uploadImageFile } from "@/libs/upload-image";
import { initialFormState, type SendKudosAction, type SendKudosFormState } from "@/types/send-kudos";
import type { KudosPost } from "@/types/live-board";
import { RecipientField } from "./RecipientField";
import { TitleField } from "./TitleField";
import { MessageEditor } from "./MessageEditor";
import { HashtagField } from "./HashtagField";
import { ImageUploader } from "./ImageUploader";
import { AnonymousToggle } from "./AnonymousToggle";
import { ModalFooter } from "./ModalFooter";

export function sendKudosReducer(
  state: SendKudosFormState,
  action: SendKudosAction,
): SendKudosFormState {
  switch (action.type) {
    case "set-recipient":
      return {
        ...state,
        recipient: action.user,
        recipientId: action.user?.id ?? null,
        isDirty: true,
        errors: { ...state.errors, recipientId: undefined },
      };
    case "set-title":
      return { ...state, title: action.value, isDirty: true, errors: { ...state.errors, title: undefined } };
    case "set-message":
      return {
        ...state,
        message: action.value,
        mentions: action.mentions ?? state.mentions,
        isDirty: true,
        errors: { ...state.errors, message: undefined },
      };
    case "add-hashtag":
      if (state.hashtags.length >= 5 || state.hashtags.some((h) => h.id === action.hashtag.id)) {
        return state;
      }
      return {
        ...state,
        hashtags: [...state.hashtags, action.hashtag],
        isDirty: true,
        errors: { ...state.errors, hashtags: undefined },
      };
    case "remove-hashtag":
      return {
        ...state,
        hashtags: state.hashtags.filter((h) => h.id !== action.id),
        isDirty: true,
      };
    case "add-image":
      if (state.images.length >= 5) return state;
      return { ...state, images: [...state.images, action.image], isDirty: true };
    case "update-image":
      return {
        ...state,
        images: state.images.map((img) =>
          img.id === action.id ? { ...img, ...action.patch } : img,
        ),
      };
    case "remove-image":
      return { ...state, images: state.images.filter((img) => img.id !== action.id), isDirty: true };
    case "set-anonymous":
      return { ...state, anonymous: action.value, isDirty: true };
    case "submit-start":
      return { ...state, isSubmitting: true, errors: {} };
    case "submit-success":
      return { ...initialFormState };
    case "submit-error":
      return { ...state, isSubmitting: false, errors: action.errors };
    case "reset":
      return { ...initialFormState };
    default:
      return state;
  }
}

interface SendKudosFormProps {
  currentUserId: string;
  onSuccess: (kudo: KudosPost) => void;
  onClose: () => void;
}

export function SendKudosForm({ currentUserId, onSuccess, onClose }: SendKudosFormProps) {
  const [state, dispatch] = useReducer(sendKudosReducer, initialFormState);
  const submit = useSendKudos({ state, dispatch, currentUserId, onSuccess, onClose });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await submit();
  }

  function cancel() {
    if (state.isDirty && !confirm("Bạn có chắc muốn hủy? Nội dung sẽ không được lưu.")) {
      return;
    }
    dispatch({ type: "reset" });
    onClose();
  }

  const uploading = state.images.some((img) => img.uploading);
  const canSubmit =
    !!state.recipientId &&
    state.title.trim().length > 0 &&
    state.title.trim().length <= 100 &&
    state.message.trim().length > 0 &&
    state.hashtags.length >= 1 &&
    !uploading &&
    state.recipientId !== currentUserId;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <RecipientField
        value={state.recipient}
        error={
          state.errors.recipientId ??
          (state.recipientId === currentUserId ? "Bạn không thể gửi kudo cho chính mình." : undefined)
        }
        onChange={(u) => dispatch({ type: "set-recipient", user: u })}
      />
      <TitleField
        value={state.title}
        error={state.errors.title}
        onChange={(v) => dispatch({ type: "set-title", value: v })}
      />
      <MessageEditor
        value={state.message}
        error={state.errors.message}
        onChange={(html, mentions) => dispatch({ type: "set-message", value: html, mentions })}
      />
      <HashtagField
        value={state.hashtags}
        error={state.errors.hashtags}
        onAdd={(h) => dispatch({ type: "add-hashtag", hashtag: h })}
        onRemove={(id) => dispatch({ type: "remove-hashtag", id })}
      />
      <ImageUploader
        images={state.images}
        onAdd={async (files) => {
          const room = 5 - state.images.length;
          for (const file of files.slice(0, room)) {
            const id = crypto.randomUUID();
            dispatch({
              type: "add-image",
              image: { id, url: "", uploading: true, error: null },
            });
            try {
              const url = await uploadImageFile(file);
              dispatch({ type: "update-image", id, patch: { url, uploading: false } });
            } catch (err) {
              dispatch({
                type: "update-image",
                id,
                patch: { uploading: false, error: err instanceof Error ? err.message : "Tải ảnh lỗi" },
              });
            }
          }
        }}
        onRemove={(id) => dispatch({ type: "remove-image", id })}
      />
      <AnonymousToggle
        checked={state.anonymous}
        onChange={(v) => dispatch({ type: "set-anonymous", value: v })}
      />
      {state.errors.form && (
        <p role="alert" className="text-[var(--color-kudo-error)] text-base font-bold">
          {state.errors.form}
        </p>
      )}
      <ModalFooter canSubmit={canSubmit} isSubmitting={state.isSubmitting} onCancel={cancel} />
    </form>
  );
}
