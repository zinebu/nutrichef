"use client";

import Link from "next/link";
import { PenLine, ShoppingCart, Sparkles } from "lucide-react";

export function HomeQuickActions() {
  return (
    <section className="grid grid-cols-2 gap-3 animate-fade-up stagger-4">
      <Link
        href="/recettes/nouvelle"
        className="tap-scale col-span-2 flex min-h-11 items-center gap-3 relative overflow-hidden rounded-3xl bg-accent-soft p-4 shadow-rose-soft"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-accent">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-[22px] font-bold leading-tight text-foreground">
            Nouvelle recette
          </span>
          <span className="mt-1 block text-[13px] leading-snug text-muted">
            Photo, dictée ou texte — Rubie structure et analyse
          </span>
        </span>
      </Link>

      <Link
        href="/courses"
        className="tap-scale flex min-h-11 flex-col gap-2 p-4 rounded-2xl bg-white border border-[#F3D7DD] shadow-rose-soft"
      >
        <ShoppingCart className="w-5 h-5 text-muted" />
        <span className="text-sm font-medium">Courses</span>
      </Link>

      <Link
        href="/recettes"
        className="tap-scale flex min-h-11 flex-col gap-2 p-4 rounded-2xl bg-white border border-[#F3D7DD] shadow-rose-soft"
      >
        <PenLine className="w-5 h-5 text-muted" />
        <span className="text-sm font-medium">Mes recettes</span>
      </Link>
    </section>
  );
}
