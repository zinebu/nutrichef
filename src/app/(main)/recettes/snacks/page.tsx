"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Heart, Plus, ShoppingBag, ChefHat } from "lucide-react";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { Button } from "@/components/ui/Button";
import { RecipeThumb } from "@/components/courses/RecipeThumb";
import { useRecipes } from "@/hooks/useAppData";
import { cn } from "@/lib/utils/cn";

type SnackFilter = "all" | "homemade" | "purchased" | "favorites";

export default function SnacksPage() {
  const { snacks, loading, toggleFavorite, createPurchasedSnack, createManualPurchasedSnack } = useRecipes();
  const [filter, setFilter] = useState<SnackFilter>("all");
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [productName, setProductName] = useState("");
  const [productCalories, setProductCalories] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    return snacks.filter((snack) => {
      if (filter === "homemade") return (snack.snack_kind ?? "homemade") === "homemade";
      if (filter === "purchased") return snack.snack_kind === "purchased";
      if (filter === "favorites") return snack.is_favorite;
      return true;
    });
  }, [snacks, filter]);

  const addPurchased = async () => {
    const name = productName.trim();
    if (!name || saving) return;
    setSaving(true);
    try {
      const calories = Number(productCalories);
      if (Number.isFinite(calories) && calories > 0) {
        await createManualPurchasedSnack(name, calories);
      } else {
        await createPurchasedSnack(name);
      }
      setProductName("");
      setProductCalories("");
      setCreatingProduct(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <MobileHeader title="Mes snacks" compactTitle showBack />
      <main className="px-4 py-4 pb-8 space-y-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {([
            ["all", "Tout"],
            ["homemade", "Maison"],
            ["purchased", "Achetés"],
            ["favorites", "Favoris"],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={cn(
                "shrink-0 min-h-11 px-3 rounded-full border text-[13px] font-semibold",
                filter === value
                  ? "bg-accent-soft border-accent/20 text-accent"
                  : "bg-surface border-border text-muted"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {loading ? (
            <div className="h-20 rounded-2xl bg-surface animate-pulse" />
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface px-5 py-8 text-center space-y-4">
              <p className="text-[15px] leading-[22px] text-muted">Aucun snack enregistré.</p>
              <div className="flex justify-center gap-2">
                <Link href="/recettes/nouvelle?snack=1">
                  <Button variant="secondary" size="sm">
                    <Plus className="w-4 h-4" />
                    Recette maison
                  </Button>
                </Link>
                <Button variant="secondary" size="sm" onClick={() => setCreatingProduct(true)}>
                  <ShoppingBag className="w-4 h-4" />
                  Produit acheté
                </Button>
              </div>
            </div>
          ) : (
            filtered.map((snack) => (
              <div
                key={snack.id}
                className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-3 py-2"
              >
                <RecipeThumb recipe={snack} size="sm" />
                <Link href={`/recettes/${snack.id}`} className="min-w-0 flex-1">
                  <p className="truncate text-[15px] leading-[22px] font-semibold text-foreground">{snack.name}</p>
                  <p className="text-[13px] leading-[18px] text-muted flex items-center gap-1">
                    {(snack.snack_kind ?? "homemade") === "purchased" ? (
                      <ShoppingBag className="w-3.5 h-3.5" />
                    ) : (
                      <ChefHat className="w-3.5 h-3.5" />
                    )}
                    {(snack.snack_kind ?? "homemade") === "purchased" ? "Produit acheté" : "Maison"}
                    {snack.calories_per_serving != null && ` · ${Math.round(snack.calories_per_serving)} kcal`}
                  </p>
                </Link>
                <button
                  type="button"
                  onClick={() => void toggleFavorite(snack.id)}
                  className="min-h-11 min-w-11 rounded-full flex items-center justify-center text-muted"
                  aria-label={snack.is_favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                >
                  <Heart className={cn("w-5 h-5", snack.is_favorite && "fill-accent text-accent")} />
                </button>
                <ChevronRight className="w-4 h-4 text-muted" />
              </div>
            ))
          )}
        </div>

        <div className="flex gap-2">
          <Link href="/recettes/nouvelle?snack=1" className="flex-1">
            <Button variant="secondary" className="w-full">
              <Plus className="w-4 h-4" />
              Nouveau snack
            </Button>
          </Link>
          <Button variant="secondary" className="w-auto px-4" onClick={() => setCreatingProduct(true)}>
            <ShoppingBag className="w-4 h-4" />
          </Button>
        </div>

        {creatingProduct && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <button type="button" className="absolute inset-0 bg-black/50" onClick={() => setCreatingProduct(false)} aria-label="Fermer" />
            <div className="relative w-full max-w-lg rounded-t-3xl bg-background p-4 pb-safe space-y-3">
              <p className="text-[20px] leading-[26px] font-semibold text-[#2B2320]">Produit acheté</p>
              <input
                value={productName}
                onChange={(event) => setProductName(event.target.value)}
                placeholder="Nom du produit"
                className="w-full h-12 rounded-2xl border border-border bg-surface px-4 text-[16px] leading-[22px]"
                autoFocus
              />
              <input
                value={productCalories}
                onChange={(event) => setProductCalories(event.target.value)}
                inputMode="numeric"
                placeholder="Calories (optionnel)"
                className="w-full h-12 rounded-2xl border border-border bg-surface px-4 text-[16px] leading-[22px]"
              />
              <Button className="w-full" onClick={addPurchased} disabled={!productName.trim() || saving}>
                Enregistrer le snack
              </Button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
