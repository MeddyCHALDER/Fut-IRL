export const POSITIONS = [
"GK","LB","CB","RB","CDM","CM","CAM","LW","RW","ST"
] as const;
export type Position = typeof POSITIONS[number];

export function clampStat(n: number) {
return Math.max(0, Math.min(99, Math.round(n)));
}

export function slotKeysFor433() {
return ["GK","LB","CB1","CB2","RB","CM1","CM2","CAM","LW","RW","ST"] as const;
}