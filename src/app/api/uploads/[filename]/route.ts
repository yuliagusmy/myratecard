import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const SAFE_FILENAME = /^[a-z0-9-]+\.(jpg|png|webp)$/i;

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
  if (!SAFE_FILENAME.test(filename)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const uploadDir = path.resolve(
    /*turbopackIgnore: true*/ process.cwd(),
    process.env.UPLOAD_DIR || "uploads"
  );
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
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
