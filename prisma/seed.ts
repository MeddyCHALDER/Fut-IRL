import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
const names = [
["Alice Leroy","ST"],["Brahim Diallo","CM"],["Chiara Rossi","LW"],
["David Martin","CB"],["Eva Nguyen","RB"],["Farid Benali","GK"],
["Gina Costa","RW"],["Hugo Petit","LB"],["Inès Moreau","CAM"],["Jules Blanc","CM"],
] as const;
for (const [fullName, position] of names) {
await prisma.player.create(
    { data: 
        { fullName, position, overall: 72, pac: 70, sho: 68, pas: 74, dri: 73, def: 60, phy: 71, strongFoot: "Droit", heightCm: 175, photoUrl: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(fullName)}` 
} });
}
}

main().finally(()=>prisma.$disconnect());