"use client";

import { useState, useCallback, useRef } from "react";

export function useClipboard() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = useCallback(async (text: string, message: string) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setToastMessage(message);
      setShowToast(true);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setShowToast(false);
      }, 2000);
    } catch {
      setToastMessage(text);
      setShowToast(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setShowToast(false);
      }, 2000);
    }
  }, []);

  const dismissToast = useCallback(() => {
    setShowToast(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  return { copy, showToast, toastMessage, dismissToast };
}
