import OpenAI from "openai";
import { z } from "zod";
import type { CookingType, OrganizedRecipe, RecipeCategory, RecipeTag } from "@/types";

const CATEGORIES = [
  "petit_dejeuner",
  "dejeuner",
  "diner",
  "dessert",
  "snack",
] as const satisfies readonly RecipeCategory[];

const COOKING = [
  "frit",
  "bouilli",
  "vapeur",
  "four",
  "grille",
  "saute",
  "cru",
] as const satisfies readonly CookingType[];

const TAGS = [
  "healthy",
  "sucre",
  "proteine",
  "rapide",
  "vegetarien",
  "sans_gluten",
  "leger",
  "gourmand",
] as const satisfies readonly RecipeTag[];

const UNITS = [
  "g",
  "kg",
  "ml",
  "cl",
  "L",
  "c. à soupe",
  "c. à café",
  "verre",
  "pièce",
  "tranche",
  "gousse",
  "pincée",
];

const FAT_TYPES = [
  "Aucune",
  "Huile d'olive",
  "Huile de tournesol",
  "Beurre",
  "Margarine",
  "Huile de coco",
];

const FAT_UNITS = ["g", "ml", "c. à soupe", "c. à café"];

const UNIT_ALIASES: Record<string, string> = {
  g: "g",
  gr: "g",
  gramme: "g",
  grammes: "g",
  kg: "kg",
  kilo: "kg",
  kilos: "kg",
  ml: "ml",
  millilitre: "ml",
  millilitres: "ml",
  cl: "cl",
  l: "L",
  litre: "L",
  litres: "L",
  "c. à soupe": "c. à soupe",
  "c. a soupe": "c. à soupe",
  cas: "c. à soupe",
  cs: "c. à soupe",
  "cuillère à soupe": "c. à soupe",
  "cuillere a soupe": "c. à soupe",
  "cuillères à soupe": "c. à soupe",
  "c. à café": "c. à café",
  "c. a cafe": "c. à café",
  cac: "c. à café",
  cc: "c. à café",
  "cuillère à café": "c. à café",
  "cuillere a cafe": "c. à café",
  "cuillères à café": "c. à café",
  verre: "verre",
  verres: "verre",
  pièce: "pièce",
  piece: "pièce",
  pièces: "pièce",
  unite: "pièce",
  unité: "pièce",
  tranche: "tranche",
  tranches: "tranche",
  gousse: "gousse",
  gousses: "gousse",
  pincée: "pincée",
  pincee: "pincée",
  pincées: "pincée",
};

const organizedSchema = z.object({
  name: z.string(),
  description: z.string(),
  category: z.enum(CATEGORIES),
  tags: z.array(z.enum(TAGS)).default([]),
  cookingType: z.enum(COOKING),
  prepTimeMinutes: z.number(),
  servings: z.number(),
  ingredients: z.array(
    z.object({
      name: z.string(),
      quantity: z.number(),
      unit: z.string(),
      note: z.string().optional(),
    })
  ),
  cookingFatType: z.string().nullable().optional(),
  cookingFatQuantity: z.number().nullable().optional(),
  cookingFatUnit: z.string().nullable().optional(),
  totalCookedWeightG: z.number().nullable().optional(),
  extras: z.string().optional(),
});

function normalizeUnit(unit: string, allowed: string[], fallback: string) {
  const trimmed = unit.trim();
  const direct = allowed.find((item) => item.toLowerCase() === trimmed.toLowerCase());
  if (direct) return direct;
  const alias = UNIT_ALIASES[trimmed.toLowerCase()];
  if (alias && allowed.includes(alias)) return alias;
  return fallback;
}

function normalizeFatType(value: string | null | undefined) {
  if (!value) return null;
  const match = FAT_TYPES.find((type) => type.toLowerCase() === value.trim().toLowerCase());
  if (!match || match === "Aucune") return null;
  return match;
}

/**
 * Transforme une explication orale ou écrite, dans le désordre,
 * en recette prête à remplir le formulaire.
 */
export async function organizeRecipeTranscript(transcript: string): Promise<OrganizedRecipe> {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const systemPrompt = `Tu ranges une recette expliquée librement en français, à l'oral ou à l'écrit, souvent dans le désordre, avec des hésitations et des fautes.
Tu n'inventes aucun ingrédient, aucune étape et aucune quantité que la personne n'a pas dits. Tu peux déduire la catégorie, le type de cuisson, un temps raisonnable et des tags évidents.

Champs:
- "name": un titre court et appétissant.
- "description": les étapes dans l'ordre logique de préparation, une étape par ligne, numérotées "1. ", "2. ". Reformule clairement, sans ajouter d'étape absente. S'il n'y a aucune étape, une phrase qui décrit le plat.
- "category": une valeur parmi ${CATEGORIES.join(", ")}.
- "tags": uniquement ceux qui sont évidents, parmi ${TAGS.join(", ")}. Tableau vide si rien n'est clair.
- "cookingType": une valeur parmi ${COOKING.join(", ")}. "saute" pour une poêle, "four" pour un gratin ou un gâteau au four, "cru" s'il n'y a pas de cuisson.
- "prepTimeMinutes": le temps dit par la personne, préparation et cuisson comprises. S'il n'est pas dit, une estimation entière raisonnable.
- "servings": le nombre de personnes dit. S'il n'est pas dit, 2.
- "ingredients": chaque aliment cité, dans l'ordre d'utilisation. "quantity" est un nombre. "unit" est exactement l'une de: ${UNITS.join(", ")}. Convertis "deux cuillères à soupe" en quantity 2 et unit "c. à soupe". Si la quantité n'est pas dite, quantity 1 et unit "pièce", et note "quantité non précisée". "note" sert à la variété, la marque ou la précision ("demi-écrémé", "râpé"), chaîne vide sinon.
- La matière grasse qui sert seulement à cuire ou à graisser le plat va dans cookingFat, pas dans ingredients.
- "cookingFatType": une valeur parmi ${FAT_TYPES.join(", ")}, ou null s'il n'y en a pas. "huile" sans précision -> "Huile d'olive".
- "cookingFatQuantity" et "cookingFatUnit": l'unité est parmi ${FAT_UNITS.join(", ")}. null si pas de matière grasse.
- "totalCookedWeightG": le poids après cuisson en grammes s'il est dit, sinon null.
- "extras": sauces, garnitures et finitions ajoutées au moment de servir. Chaîne vide sinon.

Réponds UNIQUEMENT en JSON valide:
{
  "name": "",
  "description": "",
  "category": "dejeuner",
  "tags": [],
  "cookingType": "saute",
  "prepTimeMinutes": 30,
  "servings": 2,
  "ingredients": [{ "name": "", "quantity": 0, "unit": "g", "note": "" }],
  "cookingFatType": null,
  "cookingFatQuantity": null,
  "cookingFatUnit": null,
  "totalCookedWeightG": null,
  "extras": ""
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: transcript },
    ],
    response_format: { type: "json_object" },
    max_tokens: 1400,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("Réponse OpenAI vide");

  const parsed = organizedSchema.parse(JSON.parse(content));
  const fatType = normalizeFatType(parsed.cookingFatType);

  return {
    name: parsed.name.trim(),
    description: parsed.description.trim(),
    category: parsed.category,
    tags: [...new Set(parsed.tags)],
    cookingType: parsed.cookingType,
    prepTimeMinutes: Math.max(1, Math.round(parsed.prepTimeMinutes)),
    servings: Math.max(1, Math.round(parsed.servings)),
    ingredients: parsed.ingredients
      .filter((ingredient) => ingredient.name.trim())
      .map((ingredient) => ({
        name: ingredient.name.trim(),
        quantity: Number.isFinite(ingredient.quantity) ? ingredient.quantity : 0,
        unit: normalizeUnit(ingredient.unit, UNITS, "pièce"),
        note: ingredient.note?.trim() || undefined,
      })),
    cookingFatType: fatType,
    cookingFatQuantity: fatType ? parsed.cookingFatQuantity ?? null : null,
    cookingFatUnit: fatType
      ? normalizeUnit(parsed.cookingFatUnit ?? "", FAT_UNITS, "c. à soupe")
      : null,
    totalCookedWeightG:
      parsed.totalCookedWeightG && parsed.totalCookedWeightG > 0
        ? Math.round(parsed.totalCookedWeightG)
        : null,
    extras: parsed.extras?.trim() ?? "",
  };
}
