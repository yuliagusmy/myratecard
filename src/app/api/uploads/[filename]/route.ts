import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { SAFE_UPLOAD_FILENAME, getUploadDir } from "@/lib/uploads";

const MIME_MAP: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!SAFE_UPLOAD_FILENAME.test(filename)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const uploadDir = getUploadDir();
  const fullPath = path.join(/*turbopackIgnore: true*/ uploadDir, filename);

  if (!fullPath.startsWith(uploadDir)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  try {
    const fileBuffer = await readFile(fullPath);
    const ext = filename.split(".").pop()?.toLowerCase() ?? "jpg";
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": MIME_MAP[ext] ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; sandbox",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
