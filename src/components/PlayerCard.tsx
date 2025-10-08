"use client";
import React from "react";

type Props = {
  fullName: string;
  position: string;
  overall: number;
  photoUrl: string;
  rarity: "or" | "argent" | "bronze";
  pac?: number;
  sho?: number;
  pas?: number;
  dri?: number;
  def?: number;
  phy?: number;
  club?: string;
  strongFoot?: string;
  heightCm?: number;
  size?: "sm" | "md";
};

const SIZE_MAP = {
  sm: { w: "w-36", h: "h-48", photo: "w-20 h-20", nameText: "text-sm" },
  md: { w: "w-64", h: "h-[380px]", photo: "w-32 h-32", nameText: "text-lg" },
} as const;

const RARITY_CONFIG = {
  bronze: {
    bg: "from-amber-800 to-amber-600",
    accent: "bg-amber-500",
    stats: "bg-amber-700",
    text: "text-amber-100"
  },
  argent: {
    bg: "from-gray-400 to-gray-300",
    accent: "bg-gray-500",
    stats: "bg-gray-600",
    text: "text-gray-800"
  },
  or: {
    bg: "from-yellow-400 to-yellow-200",
    accent: "bg-yellow-500",
    stats: "bg-yellow-600",
    text: "text-yellow-900"
  }
};

const STATS_CONFIG = {
  pac: { label: "VIT", color: "bg-green-500" },
  sho: { label: "TIR", color: "bg-red-500" },
  pas: { label: "PAS", color: "bg-blue-500" },
  dri: { label: "DRI", color: "bg-purple-500" },
  def: { label: "DEF", color: "bg-orange-500" },
  phy: { label: "PHY", color: "bg-yellow-500" },
};

export default function PlayerCard({ 
  fullName, 
  position, 
  overall, 
  photoUrl, 
  rarity = "or",
  pac = 50,
  sho = 50,
  pas = 50,
  dri = 50,
  def = 50,
  phy = 50,
  club = "",
  strongFoot,
  heightCm,
  size = "md",
}: Props) {
  const config = RARITY_CONFIG[rarity];
  const stats = { pac, sho, pas, dri, def, phy };
  const S = SIZE_MAP[size];

  return (
    <div className={`relative ${S.w} ${S.h} relative w-64 h-[380px] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-gradient-to-br ${config.bg} ${config.text} font-sans my-4`}>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 80%, rgba(255,255,255,0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      {/* Overall Rating */}
      <div className={`absolute top-4 left-4 w-12 h-12 rounded-full ${config.accent} flex items-center justify-center shadow-lg border-2 border-white/30`}>
        <span className="text-2xl font-bold text-white drop-shadow-md">{overall}</span>
      </div>

      {/* Position */}
      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full ${config.stats} backdrop-blur-sm border border-white/20`}>
        <span className="text-sm font-bold text-white uppercase tracking-wide">{position}</span>
      </div>
      {/* Player Photo */}
      <div className="absolute top-5 left-1/2 transform -translate-x-1/2">
        <div className="relative">
          <div className={`${S.photo}w-32 h-32 rounded-full border-4 border-white/30 shadow-2xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5`}>
            <img 
              src={photoUrl || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(fullName)}`} 
              alt={fullName}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Photo background glow */}
          <div className="absolute inset-0 rounded-full border-2 border-white/10 shadow-inner"></div>
        </div>
      </div>

      {/* Player Name */}
      <div className="absolute top-38 left-4 right-4">
        <div className="bg-black/40 backdrop-blur-sm rounded-lg px-1 py-1 border border-white/10">
          <h2 className={`${S.nameText} text-lg font-bold text-white text-center truncate drop-shadow-md`}>
            {fullName}
          </h2>
        </div>
      </div>

      {/* Club (optional) */}
      {club && (
        <div className="absolute top-32 left-4 right-4">
          <div className="bg-black/30 backdrop-blur-sm rounded px-2 py-1 border border-white/10">
            <p className="text-xs text-white text-center truncate opacity-90">{club}</p>
          </div>
        </div>
      )}

      

      {/* Stats Grid */}
      <div className="absolute bottom-20 left-4 right-4">
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(STATS_CONFIG).map(([key, { label, color }]) => (
            <div key={key} className="text-center">
              <div className={`${config.stats} rounded-lg p-1 border border-white/20 backdrop-blur-sm`}>
                <div className="text-[10px] font-semibold text-white/80 uppercase tracking-wide">
                  {label}
                </div>
                <div className="flex items-center justify-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${color}`}></div>
                  <span className="text-sm font-bold text-white">
                    {stats[key as keyof typeof stats]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Info */}
      <div className="absolute bottom-9 left-4 right-4 ">
        <div className="flex justify-between text-xs text-white/80">
          <div className="flex items-center space-x-1 bg-black/40 py-1 px-1 rounded-lg">
            <span className="font-semibold">Pied:</span>
            <span>{strongFoot}</span>
          </div>
          <div className="flex items-center space-x-1 bg-black/40 py-1 px-1 rounded-lg">
            <span className="font-semibold">Taille:</span>
            <span>{heightCm}cm</span>
          </div>
        </div>
      </div>

      {/* Rarity Indicator */}
      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
        <div className={`px-3 rounded-sm ${config.accent} backdrop-blur-sm border border-white/20`}>
          <span className="text-xs font-bold text-white uppercase tracking-wide">
            {rarity === "or" ? "Légende" : rarity === "argent" ? "Élite" : "Standard"}
          </span>
        </div>
      </div>

      {/* Border Effects */}
      <div className="absolute inset-0 rounded-2xl border-2 border-white/10 pointer-events-none"></div>
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent pointer-events-none card-shimmer" />
    </div>
  );
}