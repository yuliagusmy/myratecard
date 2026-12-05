import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { checkUsernameAvailability } from "@/lib/rate-card-service";

export async function GET(request: NextRequest) {
  const username = request.nextUrl.searchParams.get("username") ?? "";
  let userId: string | undefined;

  try {
    const session = await auth.api.getSession({ headers: await headers() });
    userId = session?.user?.id;
  } catch {
    userId = undefined;
  }

  const rateLimit = checkRateLimit(
    `username:${userId || getClientIp(request)}`,
    45,
    60 * 1000
  );
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        available: false,
        reason: "Terlalu banyak pengecekan username. Coba lagi sebentar.",
        normalized: username,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSec) },
      }
    );
  }

  try {
    const result = await checkUsernameAvailability(username, userId);
    return NextResponse.json(result);
  } catch (error) {
    console.error("[GET /api/username/check] Error:", error);
    return NextResponse.json(
      { available: false, reason: "Gagal mengecek username.", normalized: username },
      { status: 500 }
    );
  }
}
