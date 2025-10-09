import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
export const runtime = "nodejs";
const prisma = new PrismaClient();

export async function GET() {
  try {
    const ok = await prisma.$queryRaw`select 1 as ok`;
    return NextResponse.json({ ok: true, result: ok });
  } catch (e: unknown) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}