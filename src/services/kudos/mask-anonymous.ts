import type { KudosPost } from "@/types/live-board";

const ANON_NAME = "Người ẩn danh";

/**
 * Strips sender identity from an anonymous kudo. Server-side-only helper —
 * ensures `sender.id`, `sender.name`, `sender.avatarUrl`, department, and
 * heroTitle never reach the client when `kudo.anonymous === true`.
 */
export function maskAnonymousSender(kudo: KudosPost): KudosPost {
  if (!kudo.anonymous) return kudo;
  return {
    ...kudo,
    senderId: "anonymous",
    sender: {
      id: "anonymous",
      name: ANON_NAME,
      avatarUrl: "",
      department: "",
      starCount: 0,
      heroTitle: null,
    },
  };
}

export function maskAnonymousSenderList(kudos: KudosPost[]): KudosPost[] {
  return kudos.map(maskAnonymousSender);
}
