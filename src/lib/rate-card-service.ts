import crypto from "crypto";
import { and, desc, eq, ne, sql } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/db";
import { rateCard } from "@/db/schema";
import { createStarterRateCard, DEMO_RATE_CARD } from "@/lib/presets";
import { deleteLocalUploadFile } from "@/lib/uploads";
import { slugifyUsername } from "@/lib/utils";
import {
  RESERVED_USERNAMES,
  USERNAME_REGEX,
  rateCardPayloadSchema,
  type RateCardData,
} from "@/types/rate-card";

export interface SessionUserBasic {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

export async function getPublicRateCardByUsername(
  rawUsername: string
): Promise<RateCardData | null> {
  const normalized = rawUsername.trim().toLowerCase();
  if (!normalized) return null;

  if (normalized === "demo") {
    return DEMO_RATE_CARD;
  }

  if (!isDatabaseConfigured()) {
    return null;
  }

  try {
    const rows = await db
      .select()
      .from(rateCard)
      .where(and(eq(rateCard.username, normalized), eq(rateCard.isPublished, true)))
      .limit(1);

    const row = rows[0];
    if (!row) return null;
    return {
      ...row.data,
      username: row.username,
      isPublished: row.isPublished,
    };
  } catch (error) {
    console.error("[rate-card] Failed to fetch public rate card:", error);
    return null;
  }
}

export async function getRateCardForOwner(
  rawUsername: string,
  viewerUserId?: string | null,
  allowDraft = false
): Promise<RateCardData | null> {
  const normalized = rawUsername.trim().toLowerCase().replace(/^@+/, "");
  if (!normalized) return null;

  if (normalized === "demo") {
    return DEMO_RATE_CARD;
  }

  if (!isDatabaseConfigured()) {
    return null;
  }

  try {
    const rows = await db
      .select()
      .from(rateCard)
      .where(eq(rateCard.username, normalized))
      .limit(1);

    const row = rows[0];
    if (!row) return null;
    if (!row.isPublished && !allowDraft && row.userId !== viewerUserId) {
      return null;
    }
    return {
      ...row.data,
      username: row.username,
      isPublished: row.isPublished,
    };
  } catch (error) {
    console.error("[rate-card] Failed to fetch rate card:", error);
    return null;
  }
}

export async function checkUsernameAvailability(
  rawUsername: string,
  excludeUserId?: string
): Promise<{ available: boolean; reason?: string; normalized: string }> {
  const normalized = rawUsername.trim().toLowerCase();

  if (normalized.length < 3) {
    return { available: false, reason: "Minimal 3 karakter.", normalized };
  }
  if (normalized.length > 30) {
    return { available: false, reason: "Maksimal 30 karakter.", normalized };
  }
  if (!USERNAME_REGEX.test(normalized)) {
    return {
      available: false,
      reason: "Hanya huruf kecil, angka, titik, garis bawah, atau tanda hubung.",
      normalized,
    };
  }
  if (RESERVED_USERNAMES.has(normalized)) {
    return {
      available: false,
      reason: "Username ini dicadangkan oleh sistem.",
      normalized,
    };
  }

  if (!isDatabaseConfigured()) {
    return { available: true, normalized };
  }

  const existing = await db
    .select({ id: rateCard.id, userId: rateCard.userId })
    .from(rateCard)
    .where(
      excludeUserId
        ? and(eq(rateCard.username, normalized), ne(rateCard.userId, excludeUserId))
        : eq(rateCard.username, normalized)
    )
    .limit(1);

  if (existing.length > 0) {
    return {
      available: false,
      reason: "Username sudah dipakai kreator lain.",
      normalized,
    };
  }

  return { available: true, normalized };
}

async function generateUniqueUsername(baseInput: string): Promise<string> {
  const base = slugifyUsername(baseInput);
  const candidate = RESERVED_USERNAMES.has(base) ? `${base}-kol` : base;

  const firstCheck = await checkUsernameAvailability(candidate);
  if (firstCheck.available) {
    return firstCheck.normalized;
  }

  for (let attempt = 0; attempt < 10; attempt += 1) {
    const suffix = crypto.randomInt(100, 9999);
    const next = `${candidate.slice(0, 24)}-${suffix}`;
    const check = await checkUsernameAvailability(next);
    if (check.available) {
      return check.normalized;
    }
  }

  return `kol-${crypto.randomBytes(4).toString("hex")}`;
}

export async function getOrCreateRateCardForUser(
  user: SessionUserBasic
): Promise<RateCardData> {
  const existingRows = await db
    .select()
    .from(rateCard)
    .where(eq(rateCard.userId, user.id))
    .limit(1);

  if (existingRows[0]) {
    const row = existingRows[0];
    return {
      ...row.data,
      username: row.username,
      isPublished: row.isPublished,
    };
  }

  const baseSlugSource = user.name || user.email.split("@")[0] || "kreator";
  const username = await generateUniqueUsername(baseSlugSource);

  const starter = createStarterRateCard({
    username,
    creatorName: user.name || "Kreator Baru",
    email: user.email,
    avatarUrl: user.image || "",
    niche: "general",
    theme: "default",
  });

  await db.insert(rateCard).values({
    id: crypto.randomUUID(),
    userId: user.id,
    username: starter.username,
    theme: starter.theme,
    niche: starter.niche,
    isPublished: starter.isPublished,
    creatorName: starter.creatorName,
    avatarUrl: starter.avatarUrl,
    data: starter,
  });

  return starter;
}

export async function saveRateCardForUser(
  userId: string,
  rawPayload: unknown
): Promise<
  | { ok: true; data: RateCardData }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> }
> {
  const parsed = rateCardPayloadSchema.safeParse(rawPayload);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    const firstIssue = parsed.error.issues[0];
    return {
      ok: false,
      error: firstIssue
        ? `${firstIssue.path.join(".") || "Data"}: ${firstIssue.message}`
        : "Data rate card tidak valid.",
      fieldErrors: flattened.fieldErrors as Record<string, string[]>,
    };
  }

  const payload = parsed.data;
  const availability = await checkUsernameAvailability(payload.username, userId);
  if (!availability.available) {
    return {
      ok: false,
      error: availability.reason || "Username tidak tersedia.",
      fieldErrors: {
        username: [availability.reason || "Username tidak tersedia."],
      },
    };
  }

  const normalizedPayload: RateCardData = {
    ...payload,
    username: availability.normalized,
  };

  const existing = await db
    .select({ id: rateCard.id, avatarUrl: rateCard.avatarUrl })
    .from(rateCard)
    .where(eq(rateCard.userId, userId))
    .limit(1);

  const oldAvatarUrl = existing[0]?.avatarUrl;

  if (existing[0]) {
    await db
      .update(rateCard)
      .set({
        username: normalizedPayload.username,
        theme: normalizedPayload.theme,
        niche: normalizedPayload.niche,
        isPublished: normalizedPayload.isPublished,
        creatorName: normalizedPayload.creatorName,
        avatarUrl: normalizedPayload.avatarUrl,
        data: normalizedPayload,
        updatedAt: new Date(),
      })
      .where(eq(rateCard.userId, userId));

    if (
      oldAvatarUrl &&
      oldAvatarUrl !== normalizedPayload.avatarUrl &&
      oldAvatarUrl.startsWith("/api/uploads/")
    ) {
      const stillReferenced = await db
        .select({ id: rateCard.id })
        .from(rateCard)
        .where(and(eq(rateCard.avatarUrl, oldAvatarUrl), ne(rateCard.userId, userId)))
        .limit(1);
      if (stillReferenced.length === 0) {
        await deleteLocalUploadFile(oldAvatarUrl);
      }
    }
  } else {
    await db.insert(rateCard).values({
      id: crypto.randomUUID(),
      userId,
      username: normalizedPayload.username,
      theme: normalizedPayload.theme,
      niche: normalizedPayload.niche,
      isPublished: normalizedPayload.isPublished,
      creatorName: normalizedPayload.creatorName,
      avatarUrl: normalizedPayload.avatarUrl,
      data: normalizedPayload,
    });
  }

  return { ok: true, data: normalizedPayload };
}

export async function getRateCardStatsForUser(userId: string): Promise<{
  viewCount: number;
  waClickCount: number;
}> {
  if (!isDatabaseConfigured()) {
    return { viewCount: 0, waClickCount: 0 };
  }

  try {
    const rows = await db
      .select({
        viewCount: rateCard.viewCount,
        waClickCount: rateCard.waClickCount,
      })
      .from(rateCard)
      .where(eq(rateCard.userId, userId))
      .limit(1);

    return rows[0] ?? { viewCount: 0, waClickCount: 0 };
  } catch {
    return { viewCount: 0, waClickCount: 0 };
  }
}

export async function incrementRateCardStat(
  rawUsername: string,
  event: "view" | "wa_click"
): Promise<boolean> {
  const normalized = rawUsername.trim().toLowerCase().replace(/^@+/, "");
  if (!normalized || normalized === "demo" || !isDatabaseConfigured()) {
    return false;
  }

  try {
    await db
      .update(rateCard)
      .set(
        event === "view"
          ? { viewCount: sql`${rateCard.viewCount} + 1` }
          : { waClickCount: sql`${rateCard.waClickCount} + 1` }
      )
      .where(and(eq(rateCard.username, normalized), eq(rateCard.isPublished, true)));
    return true;
  } catch (error) {
    console.error("[rate-card] Failed to increment stat:", error);
    return false;
  }
}

export async function getPublishedUsernamesForSitemap(): Promise<
  { username: string; updatedAt: Date }[]
> {
  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    return await db
      .select({
        username: rateCard.username,
        updatedAt: rateCard.updatedAt,
      })
      .from(rateCard)
      .where(eq(rateCard.isPublished, true))
      .orderBy(desc(rateCard.updatedAt))
      .limit(5000);
  } catch {
    return [];
  }
}
