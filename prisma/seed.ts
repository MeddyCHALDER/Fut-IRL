// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // --- 0) User admin (propriétaire) ---
  const admin = await prisma.user.upsert({
    where: { email: 'admin@fut-irl.local' },
    update: {},
    create: { email: 'admin@fut-irl.local', name: 'Admin Fut-IRL', role: 'admin' },
  });

  // --- 1) League + Season ---
  const league = await prisma.league.upsert({
    where: { id: 'seed-league-1' }, // id déterministe pour idempotence simple
    update: {},
    create: {
      id: 'seed-league-1',
      name: 'Fut-IRL League',
      description: 'Ligue de démonstration',
      isPrivate: false,
      createdById: admin.id,
    },
  });

  const memberOwner = await prisma.leagueMember.upsert({
    where: { userId_leagueId: { userId: admin.id, leagueId: league.id } },
    update: { role: 'owner' },
    create: { userId: admin.id, leagueId: league.id, role: 'owner' },
  });

  const season = await prisma.season.upsert({
    where: { id: 'seed-season-2025' },
    update: {},
    create: {
      id: 'seed-season-2025',
      leagueId: league.id,
      name: '2025-2026',
      startDate: new Date(new Date().getFullYear(), 7, 1), // 1er août année courante
      endDate: new Date(new Date().getFullYear() + 1, 5, 30), // 30 juin année suivante
      isActive: true,
    },
  });

  // --- 2) Teams (5v5 & 7v7) ---
  const teamA = await prisma.team.upsert({
    where: { id: 'seed-team-5v5' },
    update: {},
    create: {
      id: 'seed-team-5v5',
      name: 'Santiago Five',
      formationName: '5v5',
      formationSize: 5,
      isPublic: true,
      ownerId: admin.id,
    },
  });

  const teamB = await prisma.team.upsert({
    where: { id: 'seed-team-7v7' },
    update: {},
    create: {
      id: 'seed-team-7v7',
      name: 'Valpo Seven',
      formationName: '7v7',
      formationSize: 7,
      isPublic: true,
      ownerId: admin.id,
    },
  });

  // --- 3) Team slots (layout simple) ---
  async function ensureSlots(teamId: string, size: number) {
    const existing = await prisma.teamSlot.count({ where: { teamId } });
    if (existing >= size) return;
    const data = Array.from({ length: size }).map((_, i) => ({
      teamId,
      index: i,
      slotKey: i === 0 ? 'GK' : `P${i}`,
      x: i === 0 ? 0.5 : (i / (size - 1)),
      y: i === 0 ? 0.9 : 0.25 + 0.5 * (i % 2), // juste pour “dessiner” un peu
    }));
    await prisma.teamSlot.createMany({ data, skipDuplicates: true });
  }
  await ensureSlots(teamA.id, teamA.formationSize);
  await ensureSlots(teamB.id, teamB.formationSize);

  // --- 4) Players (quelques exemples) ---
  await prisma.player.createMany({
    data: [
      // Team A (5v5)
      { fullName: 'Juan Keeper', position: 'GK', overall: 78, pac: 42, sho: 20, pas: 62, dri: 55, def: 70, phy: 76, strongFoot: 'Droit', heightCm: 185, club: 'Santiago', teamId: teamA.id, ownerId: admin.id },
      { fullName: 'Marco Back',   position: 'DF', overall: 74, pac: 70, sho: 40, pas: 65, dri: 68, def: 72, phy: 75, strongFoot: 'Droit', heightCm: 182, club: 'Santiago', teamId: teamA.id, ownerId: admin.id },
      { fullName: 'Leo Mid',      position: 'MF', overall: 79, pac: 78, sho: 72, pas: 80, dri: 82, def: 60, phy: 73, strongFoot: 'Gauche', heightCm: 177, club: 'Santiago', teamId: teamA.id, ownerId: admin.id },
      { fullName: 'Pablo Wing',   position: 'LW', overall: 77, pac: 84, sho: 75, pas: 74, dri: 80, def: 45, phy: 70, strongFoot: 'Gauche', heightCm: 176, club: 'Santiago', teamId: teamA.id, ownerId: admin.id },
      { fullName: 'Diego Striker',position: 'ST', overall: 81, pac: 83, sho: 85, pas: 72, dri: 79, def: 38, phy: 78, strongFoot: 'Droit', heightCm: 181, club: 'Santiago', teamId: teamA.id, ownerId: admin.id },

      // Team B (7v7)
      { fullName: 'Carlos GK',    position: 'GK', overall: 76, pac: 40, sho: 20, pas: 60, dri: 52, def: 68, phy: 74, strongFoot: 'Droit', heightCm: 186, club: 'Valpo', teamId: teamB.id, ownerId: admin.id },
      { fullName: 'Nico DF1',     position: 'DF', overall: 73, pac: 69, sho: 38, pas: 63, dri: 65, def: 71, phy: 74, strongFoot: 'Droit', heightCm: 183, club: 'Valpo', teamId: teamB.id, ownerId: admin.id },
      { fullName: 'Seba DF2',     position: 'DF', overall: 72, pac: 67, sho: 36, pas: 62, dri: 64, def: 70, phy: 73, strongFoot: 'Gauche', heightCm: 184, club: 'Valpo', teamId: teamB.id, ownerId: admin.id },
      { fullName: 'Matias MF1',   position: 'MF', overall: 75, pac: 74, sho: 69, pas: 76, dri: 78, def: 58, phy: 72, strongFoot: 'Droit', heightCm: 178, club: 'Valpo', teamId: teamB.id, ownerId: admin.id },
      { fullName: 'Tomi MF2',     position: 'MF', overall: 74, pac: 73, sho: 68, pas: 75, dri: 77, def: 56, phy: 71, strongFoot: 'Gauche', heightCm: 176, club: 'Valpo', teamId: teamB.id, ownerId: admin.id },
      { fullName: 'Bruno FW1',    position: 'FW', overall: 78, pac: 82, sho: 80, pas: 71, dri: 79, def: 40, phy: 76, strongFoot: 'Droit', heightCm: 180, club: 'Valpo', teamId: teamB.id, ownerId: admin.id },
      { fullName: 'Facu FW2',     position: 'FW', overall: 77, pac: 81, sho: 79, pas: 70, dri: 78, def: 39, phy: 75, strongFoot: 'Gauche', heightCm: 179, club: 'Valpo', teamId: teamB.id, ownerId: admin.id },
    ],
    skipDuplicates: true,
  });

  // --- 5) LeagueTeam (liaison équipe ↔ ligue) ---
  const ltA = await prisma.leagueTeam.upsert({
    where: { id: 'seed-lt-A' },
    update: {},
    create: { id: 'seed-lt-A', leagueId: league.id, teamId: teamA.id },
  });
  const ltB = await prisma.leagueTeam.upsert({
    where: { id: 'seed-lt-B' },
    update: {},
    create: { id: 'seed-lt-B', leagueId: league.id, teamId: teamB.id },
  });

  // --- 6) Fixtures (1 programmé, 1 terminé) ---
  const scheduled = await prisma.fixture.upsert({
    where: { id: 'seed-fix-1' },
    update: {},
    create: {
      id: 'seed-fix-1',
      seasonId: season.id,
      matchDate: new Date(Date.now() + 3 * 24 * 3600 * 1000), // +3 jours
      location: 'Estadio Fut-IRL',
      homeId: ltA.id,
      awayId: ltB.id,
      status: 'scheduled',
    },
  });

  const played = await prisma.fixture.upsert({
    where: { id: 'seed-fix-2' },
    update: {},
    create: {
      id: 'seed-fix-2',
      seasonId: season.id,
      matchDate: new Date(Date.now() - 2 * 24 * 3600 * 1000), // -2 jours
      location: 'Cancha Centro',
      homeId: ltB.id,
      awayId: ltA.id,
      status: 'played',
    },
  });

  await prisma.matchSheet.upsert({
    where: { fixtureId: played.id },
    update: {},
    create: {
      fixtureId: played.id,
      homeScore: 3,
      awayScore: 1,
      isLocked: true,
    },
  });

  // --- 7) Standing (optionnel, juste une ligne vide pour la saison) ---
  await prisma.standing.upsert({
    where: { seasonId_leagueTeamId: { seasonId: season.id, leagueTeamId: ltA.id } },
    update: {},
    create: { seasonId: season.id, leagueTeamId: ltA.id },
  });
  await prisma.standing.upsert({
    where: { seasonId_leagueTeamId: { seasonId: season.id, leagueTeamId: ltB.id } },
    update: {},
    create: { seasonId: season.id, leagueTeamId: ltB.id },
  });

  console.log('✅ Seed terminé avec succès');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
