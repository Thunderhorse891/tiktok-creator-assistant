import { NextResponse } from "next/server";
import { parseTrendPayload } from "../../../../lib/trend-import";
import { readTrends, writeTrends } from "../../../../lib/fs-store";

export async function POST(req) {
  const { format, payload } = await req.json();
  const parsed = parseTrendPayload(format, payload);
  const existing = readTrends();
  const combined = [...existing, ...parsed].map((t, idx) => ({ id: `trend-${idx + 1}`, ...t }));
  writeTrends(combined);
  return NextResponse.json({ ok: true, imported: parsed.length });
}
