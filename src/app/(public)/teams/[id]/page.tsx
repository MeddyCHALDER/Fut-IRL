import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import PlayerCard from "@/components/PlayerCard";

export default async function TeamPublicPage({ params }: { params: { id: string } }) {
const team = await prisma.team.findUnique({
where: { id: params.id },
include: { slots: { include: { player: true } } },
});
if (!team || !team.isPublic) return notFound();

interface Player {
    id: string;
    fullName: string;
    position: string;
    overall: number;
    photoUrl?: string | null;
}

interface Slot {
    id: string;
    slotKey: string;
    player: Player | null;
}

interface Team {
    id: string;
    name: string;
    formation: string;
    isPublic: boolean;
    slots: Slot[];
}

const slots: Slot[] = (team as Team).slots.sort((a, b) => a.slotKey.localeCompare(b.slotKey));
const chemistry = slots.reduce((acc, s) => acc + (s.player && s.slotKey.startsWith(s.player.position) ? 1 : 0), 0);

return (
<main className="grid gap-6">
<section className="card p-6">
<h2 className="text-2xl font-semibold">{team.name}</h2>
<p className="text-neutral-600">Formation : {team.formation} · Chimie : <b>{chemistry}</b></p>
</section>

<section className="card p-6">
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div  className="rounded-3xl border-2 border-green-700/30 p-6 md:p-8"
  style={{
    backgroundImage: 'url(/pitch.svg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}>
<h3 className="font-semibold mb-2">Terrain</h3>
<div className="grid grid-cols-5 grid-rows-6 gap-3">
{slots.map((s) => (
<div key={s.id} className="flex items-center justify-center shadow-xl shadow-black/20">
{s.player ? (
          <PlayerCard
            size="sm"
            fullName={s.player.fullName}
            position={s.player.position}
            overall={s.player.overall}
            photoUrl={s.player.photoUrl || `https://api.dicebear.com/8.x/initials/png?seed=${encodeURIComponent(s.player.fullName)}`}
            rarity={s.player.overall >= 80 ? "or" : s.player.overall >= 70 ? "argent" : "bronze"}
          />
        ) : (
          <span className="text-xs text-neutral-200">{s.slotKey}</span>
        )}
</div>
))}
</div>
</div>

<div>
<h3 className="font-semibold mb-2">Liste des joueurs</h3>
<ul className="space-y-2">
{slots.filter(s=>s.player).map((s) => (
<li key={s.id} className="border rounded-xl p-2 flex items-center gap-2">
{/* eslint-disable-next-line @next/next/no-img-element */}
<img src={s.player!.photoUrl || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(s.player!.fullName)}`} alt="" className="h-8 w-8 rounded-lg" />
<div className="flex-1">
<div className="font-medium">{s.player!.fullName}</div>
<div className="text-xs text-neutral-500">{s.player!.position} · {s.player!.overall}</div>
</div>
<span className="text-xs text-neutral-500">{s.slotKey}</span>
</li>
))}
</ul>
</div>
</div>
</section>
</main>
);
}