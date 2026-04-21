const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

interface SignedUploadResponse {
  uploadUrl: string;
  token: string;
  publicUrl: string;
  path: string;
}

export async function uploadImageFile(file: File): Promise<string> {
  if (!ALLOWED_MIME.has(file.type)) {
    throw new Error("Chỉ chấp nhận ảnh JPEG, PNG, WebP");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Ảnh vượt quá 5 MB");
  }

  const signRes = await fetch("/api/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      filename: file.name,
      contentType: file.type,
      size: file.size,
    }),
  });

  if (signRes.status === 413) {
    throw new Error("Ảnh quá lớn hoặc định dạng không hỗ trợ");
  }
  if (!signRes.ok) {
    throw new Error("Không thể tải ảnh lên");
  }

  const signed = (await signRes.json()) as SignedUploadResponse;

  const putRes = await fetch(signed.uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!putRes.ok) {
    throw new Error("Tải ảnh lên lưu trữ thất bại");
  }

  return signed.publicUrl;
}
