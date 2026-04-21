import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";
import { getSignedUploadUrl } from "@/services/kudos/get-upload-url";
import { uploadRequestSchema } from "@/services/kudos/schemas";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = uploadRequestSchema.safeParse(body);
  if (!parsed.success) {
    const flat = parsed.error.flatten();
    const sizeErrs = flat.fieldErrors.size ?? [];
    const status = sizeErrs.length > 0 ? 413 : 400;
    return NextResponse.json({ error: flat }, { status });
  }

  const result = await getSignedUploadUrl(parsed.data, user.id);
  if (result.error || !result.data) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  return NextResponse.json(result.data);
}
