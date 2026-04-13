import { z } from "zod";

export const createKudosSchema = z.object({
  receiverId: z.string().uuid("Invalid receiver ID"),
  message: z.string().min(1, "Message is required").max(2000, "Message too long"),
  hashtags: z.array(z.string().uuid()).max(5, "Maximum 5 hashtags").default([]),
  images: z.array(z.string().url()).max(5, "Maximum 5 images").default([]),
});

export const listKudosSchema = z.object({
  cursor: z.string().uuid().optional(),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  hashtag: z.string().uuid().optional(),
  department: z.string().uuid().optional(),
});

export const highlightKudosSchema = z.object({
  hashtag: z.string().uuid().optional(),
  department: z.string().uuid().optional(),
});

export const heartActionSchema = z.object({
  kudosId: z.string().uuid("Invalid kudos ID"),
});

export const profileQuerySchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
});

export type CreateKudosInput = z.infer<typeof createKudosSchema>;
export type ListKudosInput = z.infer<typeof listKudosSchema>;
export type HighlightKudosInput = z.infer<typeof highlightKudosSchema>;
