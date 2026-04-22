import { createClient } from "@/libs/supabase/server";
import { sanitizeKudoHtml, extractMentionIds } from "@/libs/sanitize-html";
import { maskAnonymousSender, maskAnonymousSenderList } from "./mask-anonymous";
import type { KudosPost, PaginatedResponse } from "@/types/live-board";
import type { CreateKudosInput, ListKudosInput, HighlightKudosInput } from "./schemas";

const KUDOS_SELECT = `
  id,
  title,
  message,
  images,
  anonymous,
  created_at,
  sender_id,
  receiver_id,
  sender:profiles!kudos_sender_id_fkey(id, name, avatar_url, department, star_count, hero_title),
  receiver:profiles!kudos_receiver_id_fkey(id, name, avatar_url, department, star_count, hero_title),
  hashtags:kudos_hashtags(hashtag:hashtags(name)),
  mentions:kudo_mentions(user:profiles!kudo_mentions_mentioned_user_id_fkey(id, name, avatar_url)),
  hearts(count)
` as const;

function mapKudosRow(row: Record<string, unknown>): KudosPost {
  const sender = row.sender as Record<string, unknown>;
  const receiver = row.receiver as Record<string, unknown>;
  const hashtagJoins = row.hashtags as Array<{ hashtag: { name: string } }>;
  const mentionJoins = row.mentions as Array<{ user: { id: string; name: string; avatar_url: string | null } }> | null;
  const heartsAgg = row.hearts as Array<{ count: number }>;

  return {
    id: row.id as string,
    senderId: row.sender_id as string,
    receiverId: row.receiver_id as string,
    sender: {
      id: sender.id as string,
      name: sender.name as string,
      avatarUrl: sender.avatar_url as string,
      department: sender.department as string,
      starCount: sender.star_count as number,
      heroTitle: (sender.hero_title as string) || null,
    },
    receiver: {
      id: receiver.id as string,
      name: receiver.name as string,
      avatarUrl: receiver.avatar_url as string,
      department: receiver.department as string,
      starCount: receiver.star_count as number,
      heroTitle: (receiver.hero_title as string) || null,
    },
    title: (row.title as string) ?? "",
    message: row.message as string,
    hashtags: hashtagJoins?.map((h) => h.hashtag.name) ?? [],
    images: (row.images as string[]) ?? [],
    mentions:
      mentionJoins?.map((m) => ({
        id: m.user.id,
        name: m.user.name,
        avatarUrl: m.user.avatar_url,
      })) ?? [],
    anonymous: Boolean(row.anonymous),
    heartCount: heartsAgg?.[0]?.count ?? 0,
    isLikedByCurrentUser: false,
    createdAt: row.created_at as string,
  };
}

export async function listKudos(
  input: ListKudosInput,
  currentUserId: string,
): Promise<{ data: PaginatedResponse<KudosPost> | null; error: string | null }> {
  const supabase = await createClient();

  let query = supabase
    .from("kudos")
    .select(KUDOS_SELECT)
    .order("created_at", { ascending: false })
    .limit(input.limit + 1);

  if (input.cursor) {
    const cursorKudos = await supabase
      .from("kudos")
      .select("created_at")
      .eq("id", input.cursor)
      .single();

    if (cursorKudos.data) {
      query = query.lt("created_at", cursorKudos.data.created_at);
    }
  }

  const { data, error } = await query;

  if (error) {
    return { data: null, error: error.message };
  }

  const hasMore = data.length > input.limit;
  const items = hasMore ? data.slice(0, input.limit) : data;

  const kudos = items.map((row) => mapKudosRow(row as Record<string, unknown>));

  const likedIds = await getUserLikedKudosIds(currentUserId, kudos.map((k) => k.id));
  for (const k of kudos) {
    k.isLikedByCurrentUser = likedIds.has(k.id);
  }

  return {
    data: {
      data: maskAnonymousSenderList(kudos),
      nextCursor: hasMore ? kudos[kudos.length - 1].id : null,
    },
    error: null,
  };
}

export async function getHighlightKudos(
  input: HighlightKudosInput,
  currentUserId: string,
): Promise<{ data: KudosPost[] | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("kudos")
    .select(KUDOS_SELECT)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return { data: null, error: error.message };
  }

  const mapped = (data as Array<Record<string, unknown>>).map((row) =>
    mapKudosRow(row),
  );

  const sorted = mapped.sort((a, b) => b.heartCount - a.heartCount).slice(0, 5);

  const likedIds = await getUserLikedKudosIds(currentUserId, sorted.map((k) => k.id));
  for (const k of sorted) {
    k.isLikedByCurrentUser = likedIds.has(k.id);
  }

  return { data: maskAnonymousSenderList(sorted), error: null };
}

export async function createKudos(
  input: CreateKudosInput,
  senderId: string,
): Promise<{ data: { id: string } | null; error: string | null }> {
  const supabase = await createClient();

  const cleanMessage = sanitizeKudoHtml(input.message);
  const htmlMentions = extractMentionIds(cleanMessage);
  const mergedMentions = Array.from(new Set([...input.mentions, ...htmlMentions]));

  const { data, error } = await supabase
    .from("kudos")
    .insert({
      sender_id: senderId,
      receiver_id: input.receiverId,
      title: input.title,
      message: cleanMessage,
      images: input.images,
      anonymous: input.anonymous,
    })
    .select("id")
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  if (input.hashtags.length > 0) {
    const { error: hashtagErr } = await supabase.from("kudos_hashtags").insert(
      input.hashtags.map((hashtagId) => ({
        kudos_id: data.id,
        hashtag_id: hashtagId,
      })),
    );
    if (hashtagErr) {
      return { data: null, error: hashtagErr.message };
    }
  }

  if (mergedMentions.length > 0) {
    const { error: mentionErr } = await supabase.from("kudo_mentions").insert(
      mergedMentions.map((userId) => ({
        kudos_id: data.id,
        mentioned_user_id: userId,
      })),
    );
    if (mentionErr) {
      return { data: null, error: mentionErr.message };
    }
  }

  return { data: { id: data.id }, error: null };
}

export async function getKudoById(
  kudoId: string,
  currentUserId: string,
): Promise<{ data: KudosPost | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("kudos")
    .select(KUDOS_SELECT)
    .eq("id", kudoId)
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  const mapped = mapKudosRow(data as unknown as Record<string, unknown>);
  const likedIds = await getUserLikedKudosIds(currentUserId, [mapped.id]);
  mapped.isLikedByCurrentUser = likedIds.has(mapped.id);
  return { data: maskAnonymousSender(mapped), error: null };
}

async function getUserLikedKudosIds(
  userId: string,
  kudosIds: string[],
): Promise<Set<string>> {
  if (kudosIds.length === 0) return new Set();

  const supabase = await createClient();
  const { data } = await supabase
    .from("hearts")
    .select("kudos_id")
    .eq("user_id", userId)
    .in("kudos_id", kudosIds);

  return new Set(data?.map((h) => h.kudos_id) ?? []);
}
