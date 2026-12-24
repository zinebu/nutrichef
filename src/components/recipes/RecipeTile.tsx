"use client";

import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Clock, Flame, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { RECIPE_CATEGORIES } from "@/lib/constants";
import { formatPrepTime } from "@/lib/utils/format-prep-time";
import type { Recipe } from "@/types";

interface RecipeTileProps {
  recipe: Recipe;
  featured?: boolean;
  onToggleFavorite?: (id: string) => void;
}

export const RecipeTile = memo(function RecipeTile({
  recipe,
  featured = false,
  onToggleFavorite,
}: RecipeTileProps) {
  const categoryLabel =
    RECIPE_CATEGORIES.find((c) => c.value === recipe.category)?.label ?? recipe.category;

  return (
    <Link
      href={`/recettes/${recipe.id}`}
      className={cn(
        "tap-scale group block",
        featured && "col-span-2",
        !recipe.photo_url && "overflow-hidden rounded-2xl border border-border bg-surface shadow-rose-soft"
      )}
    >
      <div
        className={cn(
          "relative h-[190px] overflow-hidden",
          recipe.photo_url && "rounded-2xl border border-border bg-surface shadow-rose-soft",
          !recipe.photo_url && "bg-gradient-to-br from-accent-soft to-background"
        )}
      >
        {recipe.photo_url ? (
          recipe.photo_url.startsWith("data:") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={recipe.photo_url}
              alt={recipe.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-active:scale-105"
            />
          ) : (
            <Image
              src={recipe.photo_url}
              alt={recipe.name}
              fill
              loading="lazy"
              className="object-cover transition-transform duration-500 group-active:scale-105"
              sizes={featured ? "440px" : "220px"}
            />
          )
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent-soft to-background">
            <UtensilsCrossed
              className="h-16 w-16 text-accent/70"
              strokeWidth={1.5}
            />
          </div>
        )}

        {recipe.photo_url && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite?.(recipe.id);
            e.currentTarget.classList.add("animate-pop");
          }}
          className={cn(
            "absolute top-2 right-2 p-2 min-h-11 min-w-11 rounded-full flex items-center justify-center",
            recipe.photo_url ? "bg-black/25 backdrop-blur-sm" : "bg-white/90 border border-border"
          )}
          aria-label="Favori"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-all duration-200",
              recipe.is_favorite
                ? "fill-accent text-accent scale-110"
                : recipe.photo_url
                  ? "text-white/90"
                  : "text-muted"
            )}
          />
        </button>

        {recipe.photo_url && (
          <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
            <p className="text-xs uppercase tracking-widest opacity-90">
              {categoryLabel}
            </p>
            <h3
              className={cn(
                "font-bold leading-tight mt-0.5 line-clamp-2",
                featured ? "text-xl" : "text-base"
              )}
            >
              {recipe.name}
            </h3>
            <div className="flex items-center gap-2.5 mt-1 text-xs opacity-95">
              {recipe.calories_per_serving != null && (
                <span className="flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  {Math.round(recipe.calories_per_serving)} kcal
                </span>
              )}
              {recipe.prep_time_minutes != null && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatPrepTime(recipe.prep_time_minutes, { compact: true })}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
      {!recipe.photo_url && (
        <div className="px-3 py-2">
          <p className="text-xs text-muted">{categoryLabel}</p>
          <h3 className="mt-0.5 text-sm font-bold leading-tight line-clamp-2 text-foreground">
            {recipe.name}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-metadata">
            {recipe.calories_per_serving != null && (
              <span>{Math.round(recipe.calories_per_serving)} kcal</span>
            )}
            {recipe.prep_time_minutes != null && (
              <span>{formatPrepTime(recipe.prep_time_minutes, { compact: true })}</span>
            )}
          </div>
        </div>
      )}
    </Link>
  );
});
