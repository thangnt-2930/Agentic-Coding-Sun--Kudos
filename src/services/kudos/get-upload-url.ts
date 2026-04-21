import { createClient } from "@/libs/supabase/server";
import type { UploadRequestInput } from "./schemas";

const BUCKET = "kudo-images";
const SIGN_EXPIRES = 5 * 60;

function extFor(contentType: string): string {
  if (contentType === "image/png") return "png";
  if (contentType === "image/webp") return "webp";
  return "jpg";
}

export async function getSignedUploadUrl(
  input: UploadRequestInput,
  userId: string,
): Promise<{
  data: { uploadUrl: string; token: string; publicUrl: string; path: string } | null;
  error: string | null;
}> {
  const supabase = await createClient();
  const ext = extFor(input.contentType);
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUploadUrl(path, { upsert: false });

  if (error || !data) {
    return { data: null, error: error?.message ?? "Failed to sign upload URL" };
  }

  const { data: publicUrlData } = supabase.storage.from(BUCKET).getPublicUrl(path);

  return {
    data: {
      uploadUrl: data.signedUrl,
      token: data.token,
      publicUrl: publicUrlData.publicUrl,
      path,
    },
    error: null,
  };
}

export { SIGN_EXPIRES };
