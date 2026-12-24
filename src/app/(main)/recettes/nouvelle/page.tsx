"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { RecipeForm } from "@/components/recipes/RecipeForm";
import { useRecipes } from "@/hooks/useAppData";
import type { CreateRecipeInput } from "@/types";

export default function NewRecipePage() {
  const router = useRouter();
  const [isSnack, setIsSnack] = useState(false);

  useEffect(() => {
    setIsSnack(window.location.search.includes("snack=1"));
  }, []);

  const { createRecipe } = useRecipes();

  const handleSubmit = async (data: CreateRecipeInput) => {
    await createRecipe({ ...data, category: isSnack ? "snack" : data.category, snack_kind: isSnack ? "homemade" : undefined });
    router.push(isSnack ? "/recettes/snacks" : "/recettes");
  };

  return (
    <>
      <MobileHeader title={isSnack ? "Nouveau snack" : "Nouvelle recette"} handwritten showBack />
      <main className="px-4 py-4">
        <RecipeForm
          onSubmit={handleSubmit}
          forcedCategory={isSnack ? "snack" : undefined}
          snackKind={isSnack ? "homemade" : undefined}
        />
      </main>
    </>
  );
}
