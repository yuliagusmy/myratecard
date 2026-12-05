import { and, eq, ne } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { rateCard, user } from "@/db/schema";
import { requireAdminSession } from "@/lib/admin";
import { deleteLocalUploadFile } from "@/lib/uploads";

const togglePublishSchema = z.object({
  isPublished: z.boolean(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ userId: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  const { userId } = await context.params;
  if (!userId) {
    return NextResponse.json({ error: "ID pengguna tidak valid." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request tidak valid." }, { status: 400 });
  }

  const parsed = togglePublishSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Parameter isPublished harus berupa boolean." },
      { status: 400 }
    );
  }

  try {
    const existingRows = await db
      .select()
      .from(rateCard)
      .where(eq(rateCard.userId, userId))
      .limit(1);

    const row = existingRows[0];
    if (!row) {
      return NextResponse.json(
        { error: "Rate card untuk akun ini belum dibuat." },
        { status: 404 }
      );
    }

    const nextPublished = parsed.data.isPublished;
    await db
      .update(rateCard)
      .set({
        isPublished: nextPublished,
        data: {
          ...row.data,
          isPublished: nextPublished,
        },
        updatedAt: new Date(),
      })
      .where(eq(rateCard.userId, userId));

    return NextResponse.json({ ok: true, isPublished: nextPublished });
  } catch (error) {
    console.error("[PATCH /api/admin/users/[userId]] Error:", error);
    return NextResponse.json(
      { error: "Gagal mengubah status publikasi rate card." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ userId: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
  }

  const { userId } = await context.params;
  if (!userId) {
    return NextResponse.json({ error: "ID pengguna tidak valid." }, { status: 400 });
  }

  if (userId === session.user.id) {
    return NextResponse.json(
      { error: "Tidak dapat menghapus akun admin yang sedang aktif." },
      { status: 400 }
    );
  }

  try {
    const targetUsers = await db
      .select({ id: user.id })
      .from(user)
      .where(eq(user.id, userId))
      .limit(1);

    if (!targetUsers[0]) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
    }

    const cardRows = await db
      .select({ avatarUrl: rateCard.avatarUrl })
      .from(rateCard)
      .where(eq(rateCard.userId, userId))
      .limit(1);

    const avatarUrl = cardRows[0]?.avatarUrl;

    await db.delete(user).where(eq(user.id, userId));

    if (avatarUrl && avatarUrl.startsWith("/api/uploads/")) {
      const stillUsed = await db
        .select({ id: rateCard.id })
        .from(rateCard)
        .where(and(eq(rateCard.avatarUrl, avatarUrl), ne(rateCard.userId, userId)))
        .limit(1);
      if (stillUsed.length === 0) {
        await deleteLocalUploadFile(avatarUrl);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DELETE /api/admin/users/[userId]] Error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus akun kreator." },
      { status: 500 }
    );
  }
}
