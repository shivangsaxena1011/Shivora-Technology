import { NextResponse } from "next/server";
import { checkDatabaseHealth } from "@/lib/db";

export async function GET() {
  try {
    const dbOk = checkDatabaseHealth();
    if (!dbOk) {
      return NextResponse.json(
        { status: "degraded", database: "unreachable" },
        { status: 503 }
      );
    }
    return NextResponse.json({
      status: "ok",
      service: "shivora-technologies",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { status: "error", database: "unavailable" },
      { status: 500 }
    );
  }
}
