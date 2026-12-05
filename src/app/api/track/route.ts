import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { incrementRateCardStat } from "@/lib/rate-card-service";

const trackPayloadSchema = z.object({
  username: z.string().trim().toLowerCase().min(3).max(30),
  event: z.enum(["view", "wa_click"]),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);

  const globalLimit = checkRateLimit(`track-ip:${ip}`, 60, 60 * 1000);
  if (!globalLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests." },
      {
        status: 429,
        headers: { "Retry-After": String(globalLimit.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  const parsed = trackPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  const { username, event } = parsed.data;
  if (username === "demo") {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const windowLimit = event === "view" ? 1 : 5;
  const dedupeLimit = checkRateLimit(
    `track:${event}:${ip}:${username}`,
    windowLimit,
    10 * 60 * 1000
  );

  if (!dedupeLimit.allowed) {
    return NextResponse.json({ ok: true, deduped: true });
  }

  await incrementRateCardStat(username, event);
  return NextResponse.json({ ok: true });
}
