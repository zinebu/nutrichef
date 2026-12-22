"use client";

import { Coffee, Salad, Moon, CakeSlice, Cookie, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { RecipeCategory } from "@/types";

const RAIL: Array<{
  value: RecipeCategory | "";
  label: string;
  icon: typeof Coffee;
}> = [
  { value: "", label: "Tout", icon: Sparkles },
  { value: "petit_dejeuner", label: "Matin", icon: Coffee },
  { value: "dejeuner", label: "Déjeuner", icon: Salad },
  { value: "diner", label: "Dîner", icon: Moon },
  { value: "dessert", label: "Dessert", icon: CakeSlice },
  { value: "snack", label: "Snack", icon: Cookie },
];

interface CategoryRailProps {
  active: RecipeCategory | "";
  counts: Record<string, number>;
  onSelect: (category: RecipeCategory | "") => void;
}

export function CategoryRail({ active, counts, onSelect }: CategoryRailProps) {
  return (
    <div className="contents">
      {RAIL.map(({ value, label, icon: Icon }) => {
        const isActive = active === value;
        const count = value === "" ? counts.all : counts[value];

        return (
          <button
            key={value || "all"}
            type="button"
            onClick={() => onSelect(value)}
            className="tap-scale shrink-0 flex min-h-11 items-center rounded-full p-1"
          >
            <span
              className={cn(
                "relative flex h-8 items-center gap-1.5 rounded-full border px-3 transition-colors",
                isActive
                  ? "bg-accent-soft border-accent/20 text-accent"
                  : "bg-surface border-border text-muted"
              )}
            >
              <Icon className="w-4 h-4" strokeWidth={1.75} />
              {label}
              {count > 0 && (
                <span
                  className={cn(
                    "min-w-4 text-xs font-medium",
                    isActive ? "text-accent" : "text-muted"
                  )}
                >
                  {count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
