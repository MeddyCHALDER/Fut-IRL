-- 1) Ajouter la colonne (nullable au début)
ALTER TABLE "TeamSlot" ADD COLUMN "index" INTEGER;

-- 2) Backfill: numéroter les slots par équipe à partir de 0
WITH ranked AS (
  SELECT
    id,
    "teamId",
    ROW_NUMBER() OVER (PARTITION BY "teamId" ORDER BY id) - 1 AS rn
  FROM "TeamSlot"
)
UPDATE "TeamSlot" t
SET "index" = r.rn
FROM ranked r
WHERE t.id = r.id;

-- 3) Rendre NOT NULL
ALTER TABLE "TeamSlot" ALTER COLUMN "index" SET NOT NULL;

-- 4) Contrainte d’unicité par équipe
CREATE UNIQUE INDEX "TeamSlot_teamId_index_key" ON "TeamSlot" ("teamId","index");
