import { NextResponse } from "next/server";
import { isDatabaseConfigured, pool } from "@/db";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      status: "ok",
      database: "not_configured",
    });
  }

  try {
    await pool.query("SELECT 1");
    return NextResponse.json({
      status: "ok",
      database: "connected",
    });
  } catch {
    return NextResponse.json(
      { status: "degraded", database: "unreachable" },
      { status: 503 }
    );
  }
}
