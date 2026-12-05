import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { db, isDatabaseConfigured } from "@/db";
import { rateCard, user } from "@/db/schema";
import { auth } from "@/lib/auth";
import { getUploadStorageStats } from "@/lib/uploads";
import type { ThemeId } from "@/types/rate-card";

export interface AdminCreatorRow {
  userId: string;
  userName: string;
  userEmail: string;
  userCreatedAt: string;
  rateCardId: string | null;
  username: string | null;
  creatorName: string | null;
  theme: ThemeId | null;
  isPublished: boolean | null;
  avatarUrl: string | null;
  viewCount: number;
  waClickCount: number;
  rateCardUpdatedAt: string | null;
}

export interface AdminDashboardStats {
  totalUsers: number;
  totalRateCards: number;
  publishedCount: number;
  draftCount: number;
  totalViews: number;
  totalWaClicks: number;
  uploadFileCount: number;
  uploadTotalBytes: number;
}

export interface AdminDashboardData {
  stats: AdminDashboardStats;
  creators: AdminCreatorRow[];
}

export function getAdminEmails(): Set<string> {
  const raw = process.env.ADMIN_EMAILS ?? "";
  const emails = raw
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  return new Set(emails);
}

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const allowlist = getAdminEmails();
  if (allowlist.size === 0) return false;
  return allowlist.has(email.trim().toLowerCase());
}

export async function requireAdminSession() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session?.user || !isAdminEmail(session.user.email)) {
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const uploadStats = await getUploadStorageStats();

  if (!isDatabaseConfigured()) {
    return {
      stats: {
        totalUsers: 0,
        totalRateCards: 0,
        publishedCount: 0,
        draftCount: 0,
        totalViews: 0,
        totalWaClicks: 0,
        uploadFileCount: uploadStats.fileCount,
        uploadTotalBytes: uploadStats.totalBytes,
      },
      creators: [],
    };
  }

  const rows = await db
    .select({
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      userCreatedAt: user.createdAt,
      rateCardId: rateCard.id,
      username: rateCard.username,
      creatorName: rateCard.creatorName,
      theme: rateCard.theme,
      isPublished: rateCard.isPublished,
      avatarUrl: rateCard.avatarUrl,
      viewCount: rateCard.viewCount,
      waClickCount: rateCard.waClickCount,
      rateCardUpdatedAt: rateCard.updatedAt,
    })
    .from(user)
    .leftJoin(rateCard, eq(user.id, rateCard.userId))
    .orderBy(desc(user.createdAt));

  let totalRateCards = 0;
  let publishedCount = 0;
  let draftCount = 0;
  let totalViews = 0;
  let totalWaClicks = 0;

  const creators: AdminCreatorRow[] = rows.map((row) => {
    const viewCount = row.viewCount ?? 0;
    const waClickCount = row.waClickCount ?? 0;
    if (row.rateCardId) {
      totalRateCards += 1;
      totalViews += viewCount;
      totalWaClicks += waClickCount;
      if (row.isPublished) {
        publishedCount += 1;
      } else {
        draftCount += 1;
      }
    }

    return {
      userId: row.userId,
      userName: row.userName,
      userEmail: row.userEmail,
      userCreatedAt: row.userCreatedAt.toISOString(),
      rateCardId: row.rateCardId,
      username: row.username,
      creatorName: row.creatorName,
      theme: row.theme,
      isPublished: row.isPublished,
      avatarUrl: row.avatarUrl,
      viewCount,
      waClickCount,
      rateCardUpdatedAt: row.rateCardUpdatedAt
        ? row.rateCardUpdatedAt.toISOString()
        : null,
    };
  });

  return {
    stats: {
      totalUsers: rows.length,
      totalRateCards,
      publishedCount,
      draftCount,
      totalViews,
      totalWaClicks,
      uploadFileCount: uploadStats.fileCount,
      uploadTotalBytes: uploadStats.totalBytes,
    },
    creators,
  };
}
