import { NextResponse } from "next/server";
export const runtime = "nodejs";

export async function GET() {
  const raw = process.env.DATABASE_URL ?? "";
  const prefix = raw.slice(0, 20);
  const codes = Array.from(prefix).map(c => c.charCodeAt(0)); // 34 = "
  const looksPostgres = /^postgres(ql)?:\/\//.test(raw);

  if (!raw) return NextResponse.json({ ok:false, error:"No DATABASE_URL" }, { status: 500 });
  if (!looksPostgres) {
    return NextResponse.json({
      ok:false,
      error:"DATABASE_URL invalid protocol",
      preview: prefix,
      charCodes: codes
    }, { status: 500 });
  }
  return NextResponse.json({ ok:true, preview: prefix, charCodes: codes });
}