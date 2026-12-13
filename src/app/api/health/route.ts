import { NextResponse } from "next/server";
import { checkDatabaseHealth } from "@/lib/db";

export async function GET() {
  try {
    const { ok, engine } = await checkDatabaseHealth();
    if (!ok) {
      return NextResponse.json(
        { status: "degraded", database: "unreachable", engine },
        { status: 503 }
      );
    }
    return NextResponse.json({
      status: "ok",
      service: "shivora-technologies",
      database: "connected",
      engine,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { status: "error", database: "unavailable" },
      { status: 500 }
    );
  }
}
