"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import PlayerCard from "@/components/PlayerCard";
import {
  DndContext,
  DragEndEvent,
  closestCenter,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { slotKeysFor433 } from "@/lib/types";

type Player = {
  id: string;
  fullName: string;
  position: string;
  overall: number;
  club?: string | null;
  photoUrl?: string | null;
};

export default function BuilderPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [teamName, setTeamName] = useState("Écris le nom de ton équipe");
  const [slots, setSlots] = useState<Record<string, string | null>>({});
  const [lastTeamId, setLastTeamId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetch("/api/players")
      .then((r) => r.json())
      .then(setPlayers);
  }, []);

  useEffect(() => {
    setSlots(emptyLayout());
  }, []);

  const chemistry = useMemo(
    () => computeChemistry(players, slots),
    [players, slots]
  );

  const teamOverall = useMemo(
    () => computeTeamOverall(players, slots),
    [players, slots]
  );

  function onDragEnd(e: DragEndEvent) {
    const id = String(e.active.id); // ex: p-<playerId>
    const over = (e.over?.id as string) || null; // ex: GK / LB ...
    if (!over) return;
    setSlots((s) => ({ ...s, [over]: id }));
  }

  async function saveTeam() {
    setIsSaving(true);
    const payload = { name: teamName, formation: "4-3-3", slots };

    const res = await fetch("/api/teams", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setIsSaving(false);
      return alert("Erreur lors de l'enregistrement");
    }

    const team = await res.json();
    setLastTeamId(team.id);
    setIsSaving(false);
  }

  function emptyLayout() {
    return Object.fromEntries(slotKeysFor433().map((k) => [k, null] as const));
  }

  function clearSlot(slotKey: string) {
    setSlots((s) => ({ ...s, [slotKey]: null }));
  }

  return (
    <main>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-8">
        <div className="mx-auto max-w-7xl px-4">
          {/* Header */}
          <div className="mb-8 text-center pt-8">
            <h1 className="mb-4 text-4xl font-bold text-white">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Builder d&apos;Équipe
              </span>
            </h1>
            <p className="text-lg text-gray-400">
              Glissez-déposez vos joueurs pour créer la dream team parfaite
            </p>
          </div>

          {/* Controls */}
          <div className="mb-8 rounded-2xl border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
            <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-4">
              <div>
                <input
                  className="w-full rounded-xl border border-slate-600 bg-slate-700 px-4 py-3 text-white placeholder-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nom de l'équipe"
                />
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-white">{chemistry}/11</div>
                <div className="text-sm text-gray-400">Lien</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-white">{teamOverall}</div>
                <div className="text-sm text-gray-400">Note moyenne de l'équipe</div>
              </div>

              <div className="flex gap-2">
                <button
                  className="flex-1 rounded-xl bg-slate-700 px-4 py-3 font-medium text-white transition-colors hover:bg-slate-600"
                  onClick={() => setSlots(emptyLayout())}
                  type="button"
                >
                  Réinitialiser
                </button>
                <button
                  className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 font-medium text-white transition-all hover:from-blue-700 hover:to-purple-700 disabled:opacity-50"
                  onClick={saveTeam}
                  disabled={isSaving}
                  type="button"
                >
                  {isSaving ? "Enregistrement..." : "Sauvegarder"}
                </button>
              </div>
            </div>

            {/* Team Link */}
            {lastTeamId && (
              <div className="mt-4 rounded-xl border border-slate-600 bg-slate-700/50 p-4">
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                  <div className="flex-1">
                    <p className="mb-1 font-medium text-green-400">
                      ✓ Équipe enregistrée !
                    </p>
                    <p className="text-sm text-gray-400">
                      Lien public :{" "}
                      {`${typeof window !== "undefined" ? window.location.origin : ""}/teams/${lastTeamId}`}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="rounded-lg bg-slate-600 px-4 py-2 text-sm text-white transition-colors hover:bg-slate-500"
                      onClick={() =>
                        navigator.clipboard.writeText(
                          `${window.location.origin}/teams/${lastTeamId}`
                        )
                      }
                      type="button"
                    >
                      Copier
                    </button>
                    <button
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-700"
                      onClick={() => window.open(`/teams/${lastTeamId}`, "_blank")}
                      type="button"
                    >
                      Voir
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Main Content */}
          <DndContext collisionDetection={closestCenter} onDragEnd={onDragEnd}>
            <div className="grid grid-cols-1 gap-8 xl:grid-cols-4">
              {/* Players Column */}
              <div className="xl:col-span-1">
                <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
                  <h3 className="mb-4 border-b border-slate-700 pb-2 text-xl font-semibold text-white">
                    Mes Cartes ({players.length})
                  </h3>
                  <div className="custom-scrollbar max-h-[600px] space-y-3 overflow-y-auto">
                    {players.map((player) => (
                      <DraggablePlayer
                        key={player.id}
                        id={`p-${player.id}`}
                        player={player}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Pitch */}
              <div className="xl:col-span-3">
                <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
                  <h3 className="mb-4 border-b border-slate-700 pb-2 text-xl font-semibold text-white">
                    Formation 4-3-3
                  </h3>

                  <div
                    className="rounded-3xl border-2 border-green-700/30 p-6 md:p-8"
                    style={{
                    backgroundImage: 'url(/pitch.svg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                        }}>
                    
                    <div className="grid grid-cols-5 grid-rows-6 gap-3">
                      {slotKeysFor433().map((key) => (
                        <div key={key} className="flex flex-col items-stretch">
                          <DroppableSlot
                            id={key}
                            player={
                              players.find((p) => `p-${p.id}` === slots[key]) ||
                              null
                            }
                          />
                          <button
                            className="mt-2 rounded-lg bg-red-600/20 px-2 py-1 text-xs text-red-400 transition-colors hover:bg-red-600/30"
                            onClick={() => clearSlot(key)}
                            type="button"
                          >
                            Retirer
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DndContext>
        </div>
      </div>
    </main>
  );
}

/* ——— Composants DnD ——— */

function DraggablePlayer({ id, player }: { id: string; player: Player }) {
  const { setNodeRef, listeners, attributes, transform, isDragging } =
    useDraggable({ id });
  const styleTransform = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : {};

  // Image source + optimisation conditionnelle
  const src =
    player.photoUrl ??
    `https://api.dicebear.com/8.x/initials/png?seed=${encodeURIComponent(
      player.fullName
    )}`;
  const isDicebear = !player.photoUrl;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`draggable-player flex items-center gap-2 rounded-lg border bg-white p-2${
        isDragging ? " dragging" : ""
      }`}
      style={styleTransform}
    >{player ? (
        <PlayerCard
          size="sm"
          fullName={player.fullName}
          position={player.position}
          overall={player.overall}
          photoUrl={player.photoUrl || `https://api.dicebear.com/8.x/initials/png?seed=${encodeURIComponent(player.fullName)}`}
          rarity={player.overall >= 80 ? "or" : player.overall >= 70 ? "argent" : "bronze"}
        />
      ) : (
        <span className="text-xs text-neutral-200">{id}</span>
      )}
    </div>
  );
}

function DroppableSlot({ id, player }: { id: string; player: Player | null }) {
  const { isOver, setNodeRef } = useDroppable({ id });

  // Image source + optimisation conditionnelle si un joueur est posé
  const src =
    player?.photoUrl ??
    (player
      ? `https://api.dicebear.com/8.x/initials/png?seed=${encodeURIComponent(
          player.fullName
        )}`
      : "");
  const isDicebear = !!player && !player.photoUrl;

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-[64px] items-center gap-2 rounded-xl border border-dashed p-2 ${
        isOver ? "bg-green-500/10" : ""
      }`}
    >
      {player ? (
        <>
          <Image
            src={src}
            alt={player.fullName}
            width={40}
            height={40}
            className="h-10 w-10 rounded-lg"
            unoptimized={isDicebear}
          />
          <div className="leading-tight">
            <div className="font-medium">{player.fullName}</div>
            <div className="text-xs text-neutral-500">
              {player.position} · {player.overall}
            </div>
          </div>
        </>
      ) : (
        <span className="text-xs text-neutral-500">{id}</span>
      )}
    </div>
  );
}

/* ——— Logic ——— */

function computeChemistry(
  players: Player[],
  slots: Record<string, string | null>
) {
  let score = 0;
  for (const [slotKey, playerDomId] of Object.entries(slots)) {
    if (!playerDomId) continue;
    const p = players.find((pp) => `p-${pp.id}` === playerDomId);
    if (!p) continue;
    if (slotKey.startsWith(p.position)) score += 1; // bonus simple
  }
  return score;
}

function computeTeamOverall(
  players: Player[],
  slots: Record<string, string | null>
): number {
  let total = 0;
  let count = 0;
  for (const playerDomId of Object.values(slots)) {
    if (!playerDomId) continue;
    const player = players.find((p) => `p-${p.id}` === playerDomId);
    if (player) {
      total += player.overall;
      count += 1;
    }
  }
  return count > 0 ? Math.round(total / count) : 0;
}
