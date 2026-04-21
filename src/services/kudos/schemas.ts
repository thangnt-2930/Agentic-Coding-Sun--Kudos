import { z } from "zod";

// Accept any 8-4-4-4-12 hex pattern. Seed data uses IDs like
// `a1000000-0000-0000-0000-000000000001` which aren't strict RFC 4122
// (version/variant nibbles are 0), so z.string().uuid() would reject them.
const UUID_LIKE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const uuidLike = (msg?: string) =>
  z.string().trim().regex(UUID_LIKE, msg ?? "Invalid ID");

export const createKudosSchema = z.object({
  receiverId: uuidLike("Invalid receiver ID"),
  title: z
    .string()
    .trim()
    .min(1, "Danh hiệu is required")
    .max(100, "Danh hiệu must be 100 characters or fewer"),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(2000, "Message too long"),
  hashtags: z
    .array(uuidLike("Invalid hashtag ID"))
    .min(1, "At least 1 hashtag is required")
    .max(5, "Maximum 5 hashtags"),
  images: z.array(z.string().url()).max(5, "Maximum 5 images").default([]),
  mentions: z.array(uuidLike("Invalid mention ID")).max(20, "Too many mentions").default([]),
  anonymous: z.boolean().default(false),
});

export const listKudosSchema = z.object({
  cursor: uuidLike().optional(),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  hashtag: uuidLike().optional(),
  department: uuidLike().optional(),
});

export const highlightKudosSchema = z.object({
  hashtag: uuidLike().optional(),
  department: uuidLike().optional(),
});

export const heartActionSchema = z.object({
  kudosId: uuidLike("Invalid kudos ID"),
});

export const profileQuerySchema = z.object({
  userId: uuidLike("Invalid user ID"),
});

export const searchUsersSchema = z.object({
  q: z.string().trim().min(1, "Query is required").max(80),
  limit: z.coerce.number().int().min(1).max(20).default(8),
});

export const listTitlesSchema = z.object({
  search: z.string().trim().max(100).optional(),
  limit: z.coerce.number().int().min(1).max(20).default(8),
});

export const listHashtagsSchema = z.object({
  search: z.string().trim().max(80).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export const createHashtagSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1)
    .max(40)
    .regex(/^[\p{L}\p{N}_-]+$/u, "Only letters, numbers, underscore, and hyphen are allowed"),
});

export const uploadRequestSchema = z.object({
  filename: z.string().trim().min(1).max(255),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  size: z.number().int().positive().max(5 * 1024 * 1024, "File must be 5 MB or smaller"),
});

export type CreateKudosInput = z.infer<typeof createKudosSchema>;
export type ListKudosInput = z.infer<typeof listKudosSchema>;
export type HighlightKudosInput = z.infer<typeof highlightKudosSchema>;
export type SearchUsersInput = z.infer<typeof searchUsersSchema>;
export type ListTitlesInput = z.infer<typeof listTitlesSchema>;
export type ListHashtagsInput = z.infer<typeof listHashtagsSchema>;
export type CreateHashtagInput = z.infer<typeof createHashtagSchema>;
export type UploadRequestInput = z.infer<typeof uploadRequestSchema>;
