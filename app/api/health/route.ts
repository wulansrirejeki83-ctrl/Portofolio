import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();

  try {
    const supabase = await createClient();
    const { error, count } = await supabase
      .from("categories")
      .select("slug", { count: "exact", head: true });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          database: "error",
          message: error.message,
          timestamp: new Date().toISOString(),
        },
        {
          status: 500,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        database: "connected",
        categories: count ?? 0,
        latencyMs: Date.now() - startedAt,
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      {
        ok: false,
        database: "error",
        message,
        timestamp: new Date().toISOString(),
      },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
