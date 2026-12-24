export type SnackKind = "homemade" | "purchased";

export type RecipeCategory =
  | "petit_dejeuner"
  | "dejeuner"
  | "diner"
  | "dessert"
  | "snack";

export type CookingType =
  | "frit"
  | "bouilli"
  | "vapeur"
  | "four"
  | "grille"
  | "saute"
  | "cru";

export type RecipeTag =
  | "healthy"
  | "sucre"
  | "proteine"
  | "rapide"
  | "vegetarien"
  | "sans_gluten"
  | "leger"
  | "gourmand";

export interface Ingredient {
  id?: string;
  name: string;
  quantity: number;
  unit: string;
  /** Type, variété ou marque, ex. « emmental 28% », « lait demi-écrémé » */
  note?: string;
  /** Équivalent en grammes de la mesure saisie */
  grams?: number;
  sort_order?: number;
}

export interface CookingFat {
  type: string;
  quantity: number;
  unit: string;
}

export interface NutritionData {
  detectedFoods: string[];
  caloriesTotal: number;
  caloriesPerServing: number;
  proteinsG: number;
  carbsG: number;
  fatsG: number;
  sugarG: number;
  fiberG: number;
  tips: string;
  estimatedIngredients?: Ingredient[];
  /** Précisions qui amélioreraient l'estimation */
  missingInfo?: string[];
  confidence?: string;
}

export interface Recipe {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  photo_url: string | null;
  category: RecipeCategory;
  tags: RecipeTag[];
  cooking_type: CookingType | null;
  prep_time_minutes: number | null;
  servings: number;
  is_favorite: boolean;
  calories_total: number | null;
  calories_per_serving: number | null;
  proteins_g: number | null;
  carbs_g: number | null;
  fats_g: number | null;
  sugar_g: number | null;
  fiber_g: number | null;
  nutrition_tips: string | null;
  ai_detected_foods: string[];
  ingredients?: Ingredient[];
  cooking_fat_type?: string | null;
  cooking_fat_grams?: number | null;
  total_cooked_weight_g?: number | null;
  extras?: string | null;
  created_at: string;
  updated_at: string;
  /** Type de snack, le cas échéant */
  snack_kind?: SnackKind;
}

/** Créneaux fixes d'une journée, plus les snacks facultatifs */
export type MealSlot = "petit_dejeuner" | "dejeuner" | "diner" | "snack";

export interface MealPlanItem {
  id?: string;
  day_of_week: number;
  recipe_id: string | null;
  meal_type: MealSlot;
  recipe?: Recipe;
}

export interface MealSuggestion {
  mealType: MealSlot;
  recipeId: string;
  reason: string;
}

export interface DaySuggestions {
  comment: string;
  suggestions: MealSuggestion[];
}

export interface QuickNutrition {
  name: string;
  /** Marque reconnue par l'IA, vide si le produit est générique */
  brand: string;
  /** Nature du produit : barre chocolatée, biscuit sablé, chips… */
  productType: string;
  servingDescription: string;
  caloriesPerServing: number;
  proteinsG: number;
  carbsG: number;
  fatsG: number;
  sugarG: number;
  fiberG: number;
  tips?: string;
}

export interface MealPlan {
  id: string;
  user_id: string;
  week_start: string;
  items?: MealPlanItem[];
}

export interface ShoppingListItem {
  id: string;
  shopping_list_id: string;
  name: string;
  quantity: number | null;
  unit: string | null;
  category: string;
  is_checked: boolean;
  is_manual: boolean;
}

export interface ShoppingList {
  id: string;
  user_id: string;
  meal_plan_id: string | null;
  name: string;
  items?: ShoppingListItem[];
}

export interface RecipeFilters {
  search: string;
  category: RecipeCategory | "";
  tags: RecipeTag[];
  maxCalories: number | null;
  maxPrepTime: number | null;
  cookingType: CookingType | "";
  ingredients: string[];
  favoritesOnly: boolean;
}

/** Recette rangée par l'IA à partir d'une explication libre */
export interface OrganizedRecipe {
  name: string;
  description: string;
  category: RecipeCategory;
  tags: RecipeTag[];
  cookingType: CookingType;
  prepTimeMinutes: number;
  servings: number;
  ingredients: Ingredient[];
  cookingFatType: string | null;
  cookingFatQuantity: number | null;
  cookingFatUnit: string | null;
  totalCookedWeightG: number | null;
  extras: string;
}

export interface CreateRecipeInput {
  name: string;
  description?: string;
  photo_url?: string;
  category: RecipeCategory;
  tags: RecipeTag[];
  cooking_type?: CookingType;
  prep_time_minutes?: number;
  servings?: number;
  ingredients: Ingredient[];
  nutrition?: Partial<NutritionData>;
  cooking_fat_type?: string;
  cooking_fat_grams?: number;
  total_cooked_weight_g?: number;
  extras?: string;
  snack_kind?: SnackKind;
}
