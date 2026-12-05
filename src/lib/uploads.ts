import { readdir, stat, unlink } from "fs/promises";
import path from "path";

export const SAFE_UPLOAD_FILENAME = /^[a-z0-9-]+\.(jpg|png|webp)$/i;

export function getUploadDir(): string {
  return path.resolve(
    /*turbopackIgnore: true*/ process.cwd(),
    process.env.UPLOAD_DIR || "uploads"
  );
}

export function extractLocalUploadFilename(avatarUrl?: string | null): string | null {
  if (!avatarUrl) return null;
  const trimmed = avatarUrl.trim();
  if (!trimmed.startsWith("/api/uploads/")) return null;
  const filename = trimmed.slice("/api/uploads/".length);
  if (!SAFE_UPLOAD_FILENAME.test(filename)) return null;
  return filename;
}

export async function deleteLocalUploadFile(avatarUrl?: string | null): Promise<boolean> {
  const filename = extractLocalUploadFilename(avatarUrl);
  if (!filename) return false;

  const uploadDir = getUploadDir();
  const fullPath = path.join(/*turbopackIgnore: true*/ uploadDir, filename);
  if (!fullPath.startsWith(uploadDir)) {
    return false;
  }

  try {
    await unlink(fullPath);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException)?.code === "ENOENT") {
      return false;
    }
    console.error("[uploads] Gagal menghapus file upload lama:", error);
    return false;
  }
}

export async function getUploadStorageStats(): Promise<{
  fileCount: number;
  totalBytes: number;
}> {
  const uploadDir = getUploadDir();
  try {
    const entries = await readdir(uploadDir, { withFileTypes: true });
    let fileCount = 0;
    let totalBytes = 0;

    for (const entry of entries) {
      if (!entry.isFile() || !SAFE_UPLOAD_FILENAME.test(entry.name)) continue;
      const fullPath = path.join(/*turbopackIgnore: true*/ uploadDir, entry.name);
      try {
        const info = await stat(fullPath);
        if (info.isFile()) {
          fileCount += 1;
          totalBytes += info.size;
        }
      } catch {
        // Abaikan file yang sedang dihapus bersamaan
      }
    }

    return { fileCount, totalBytes };
  } catch (error) {
    if ((error as NodeJS.ErrnoException)?.code === "ENOENT") {
      return { fileCount: 0, totalBytes: 0 };
    }
    console.error("[uploads] Gagal membaca statistik folder uploads:", error);
    return { fileCount: 0, totalBytes: 0 };
  }
}
