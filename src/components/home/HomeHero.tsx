"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus, UtensilsCrossed, ChevronRight } from "lucide-react";
import { CherryLogo } from "@/components/layout/CherryLogo";
import { Button } from "@/components/ui/Button";
import { getGreeting, formatTodayDate } from "@/lib/utils/date";

interface HomeHeroProps {
  recipeCount: number;
  favoriteCount: number;
  shoppingLeft: number;
}

export function HomeHero({ recipeCount, favoriteCount, shoppingLeft }: HomeHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 home-hero-bg" aria-hidden />
      <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/60 blur-2xl home-float" aria-hidden />
      <div className="absolute top-24 -left-10 w-32 h-32 rounded-full bg-white/50 blur-xl home-float-delayed" aria-hidden />

      <div className="relative px-4 pt-safe pb-5 max-w-lg mx-auto">
        <div className="flex items-center justify-between h-14">
          <CherryLogo size="md" animate />
          <Link href="/recettes/nouvelle">
            <Button size="sm" className="rounded-2xl w-[52px] h-[52px] min-w-[52px] p-0 shadow-sm">
              <Plus className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="mt-2">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <p className="shrink-0 text-sm text-muted capitalize">{formatTodayDate()}</p>
            <StatPill label="Recettes" value={recipeCount} href="/recettes" />
            <StatPill label="Favoris" value={favoriteCount} href="/recettes" />
            <StatPill
              label="Courses"
              value={shoppingLeft > 0 ? shoppingLeft : "OK"}
              href="/courses"
              highlight={shoppingLeft === 0}
            />
          </div>
          <h1 className="page-title mt-3">
            {getGreeting()} !
          </h1>
          <p className="text-sm text-muted mt-1">Qu&apos;est-ce qu&apos;on cuisine aujourd&apos;hui ?</p>
        </div>
      </div>
    </section>
  );
}

function StatPill({
  label,
  value,
  href,
  highlight,
}: {
  label: string;
  value: number | string;
  href: string;
  highlight?: boolean;
}) {
  return (
    <Link
      href={href}
      className="tap-scale shrink-0 flex min-h-11 items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border border-border"
    >
      <div className="flex items-center gap-1 whitespace-nowrap">
        <p className="text-[12px] text-muted leading-none">{label}</p>
        <p className={`text-[12px] font-medium leading-none ${highlight ? "text-sage" : "text-foreground"}`}>
          {value}
        </p>
      </div>
      <ChevronRight className="w-4 h-4 text-muted/60" />
    </Link>
  );
}

export function RecipePhoto({
  recipe,
  className,
  sizes = "200px",
}: {
  recipe: { name: string; photo_url: string | null };
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-accent-soft to-background ${className ?? ""}`}>
      {recipe.photo_url ? (
        recipe.photo_url.startsWith("data:") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={recipe.photo_url} alt={recipe.name} className="w-full h-full object-cover" />
        ) : (
          <Image src={recipe.photo_url} alt={recipe.name} fill className="object-cover" sizes={sizes} />
        )
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <UtensilsCrossed className="w-16 h-16 text-accent/70" strokeWidth={1.5} />
        </div>
      )}
    </div>
  );
}
