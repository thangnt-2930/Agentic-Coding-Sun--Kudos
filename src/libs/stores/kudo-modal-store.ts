import { create } from "zustand";
import type { KudosPost } from "@/types/live-board";

interface KudoModalState {
  isOpen: boolean;
  triggerElement: HTMLElement | null;
  pendingKudo: KudosPost | null;
  open: (trigger?: HTMLElement | null) => void;
  close: () => void;
  notifyCreated: (kudo: KudosPost) => void;
  consumePending: () => void;
}

export const useKudoModalStore = create<KudoModalState>((set) => ({
  isOpen: false,
  triggerElement: null,
  pendingKudo: null,
  open: (trigger) => set({ isOpen: true, triggerElement: trigger ?? null }),
  close: () => set({ isOpen: false, triggerElement: null }),
  notifyCreated: (kudo) => set({ pendingKudo: kudo }),
  consumePending: () => set({ pendingKudo: null }),
}));
