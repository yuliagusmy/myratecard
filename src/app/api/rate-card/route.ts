import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  getOrCreateRateCardForUser,
  saveRateCardForUser,
} from "@/lib/rate-card-service";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  try {
    const data = await getOrCreateRateCardForUser(session.user);
    return NextResponse.json({ data });
  } catch (error) {
    console.error("[GET /api/rate-card] Error:", error);
    return NextResponse.json(
      { error: "Gagal memuat data rate card dari database." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rateLimit = checkRateLimit(`save:${session.user.id}`, 30, 5 * 60 * 1000);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu sering menyimpan perubahan. Tunggu sebentar ya." },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request tidak valid." }, { status: 400 });
  }

  try {
    const result = await saveRateCardForUser(session.user.id, body);
    if (!result.ok) {
      return NextResponse.json(
        { error: result.error, fieldErrors: result.fieldErrors },
        { status: 400 }
      );
    }
    return NextResponse.json({ data: result.data });
  } catch (error) {
    console.error("[PUT /api/rate-card] Error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan rate card." },
      { status: 500 }
    );
  }
}
