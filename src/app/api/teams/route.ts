import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

type Slots = Record<string, string | null>;

export async function GET() {
const teams = await prisma.team.findMany({ orderBy: { createdAt: "desc" }, include: { slots: { include: { player: true } } } });
return NextResponse.json(teams);
}

export async function POST(req: NextRequest) {
const { name, formation, slots } = await req.json() as { name: string; formation: string; slots: Slots };
if (!name || !formation || !slots) return NextResponse.json({ error: "invalid" }, { status: 400 });
const team = await prisma.team.create({ data: { name, formation } });
const slotEntries = Object.entries(slots).map(([slotKey, playerDomId]) => ({
slotKey,
playerId: playerDomId ? String(playerDomId).replace(/^p-/, "") : null,
teamId: team.id,
}));
await prisma.teamSlot.createMany({ data: slotEntries });
return NextResponse.json(team);
}