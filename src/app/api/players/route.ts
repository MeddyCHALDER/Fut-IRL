import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
const players = await prisma.player.findMany({ orderBy: { createdAt: "desc" } });
return NextResponse.json(players);
}

export async function POST(req: NextRequest) {
const body = await req.json();
// naïve validation
if (!body.fullName || !body.position) return NextResponse.json({ error: "invalid" }, { status: 400 });
const p = await prisma.player.create({ data: body });
return NextResponse.json(p);
}