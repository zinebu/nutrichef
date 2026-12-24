-- Rubie - Bibliothèque Snacks
-- Non-destructive migration: existing records keep their IDs and references.

ALTER TABLE recipes
  ADD COLUMN IF NOT EXISTS snack_kind TEXT;

ALTER TABLE recipes
  DROP CONSTRAINT IF EXISTS recipes_snack_kind_check;

ALTER TABLE recipes
  ADD CONSTRAINT recipes_snack_kind_check
  CHECK (snack_kind IS NULL OR snack_kind IN ('homemade', 'purchased'));

-- Existing category=snack recipes become homemade snacks.
UPDATE recipes
SET snack_kind = 'homemade', updated_at = NOW()
WHERE category = 'snack' AND snack_kind IS NULL;

CREATE INDEX IF NOT EXISTS idx_recipes_snack_kind
  ON recipes(snack_kind)
  WHERE snack_kind IS NOT NULL;
