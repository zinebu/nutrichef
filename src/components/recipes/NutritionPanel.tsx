"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Sparkles } from "lucide-react";
import type { NutritionData } from "@/types";

interface NutritionPanelProps {
  nutrition: NutritionData;
}

const CONFIDENCE_STYLES: Record<string, string> = {
  bonne: "bg-sage-soft text-sage",
  moyenne: "bg-background text-muted",
  faible: "bg-background text-muted",
};

export function NutritionPanel({ nutrition }: NutritionPanelProps) {
  const confidence = nutrition.confidence?.toLowerCase();
  const macros = [
    { label: "Calories", value: `${Math.round(nutrition.caloriesTotal)} kcal`, highlight: true },
    { label: "Par portion", value: `${Math.round(nutrition.caloriesPerServing)} kcal` },
    { label: "Protéines", value: `${nutrition.proteinsG.toFixed(1)} g` },
    { label: "Glucides", value: `${nutrition.carbsG.toFixed(1)} g` },
    { label: "Lipides", value: `${nutrition.fatsG.toFixed(1)} g` },
    { label: "Sucres", value: `${nutrition.sugarG.toFixed(1)} g` },
    { label: "Fibres", value: `${nutrition.fiberG.toFixed(1)} g` },
  ];

  return (
    <Card elevated className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rubie-sparkle flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </span>
          <div>
            <h3 className="section-title">Analyse nutritionnelle</h3>
            <p className="text-[12px] text-[#8E8E93]">Estimé par Rubie</p>
          </div>
        </div>
        {confidence && (
          <Badge className={CONFIDENCE_STYLES[confidence] ?? "bg-surface text-muted"}>
            Fiabilité {confidence}
          </Badge>
        )}
      </div>

      {nutrition.detectedFoods.length > 0 && (
        <div>
          <p className="text-sm text-muted mb-2">Aliments reconnus par Rubie</p>
          <div className="flex flex-wrap gap-1.5">
            {nutrition.detectedFoods.map((food) => (
              <Badge key={food} className="bg-sage-soft text-sage">
                {food}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {macros.map((macro) => (
          <div
            key={macro.label}
            className="rounded-2xl bg-white p-3"
          >
            <p className="text-[12px] text-[#8E8E93]">{macro.label}</p>
            <p className="text-[17px] font-bold text-foreground">
              {macro.value}
            </p>
          </div>
        ))}
      </div>

      {nutrition.tips && (
        <div className="rounded-2xl bg-white p-3 border border-border">
          <p className="text-xs text-foreground font-medium mb-1">Conseil</p>
          <p className="text-sm">{nutrition.tips}</p>
        </div>
      )}

      {nutrition.missingInfo && nutrition.missingInfo.length > 0 && (
        <div className="rounded-2xl bg-surface p-3 border border-border">
          <p className="text-xs font-medium mb-1.5">
            Pour une estimation plus juste, précise :
          </p>
          <ul className="text-sm text-muted space-y-1 list-disc list-inside">
            {nutrition.missingInfo.map((info) => (
              <li key={info}>{info}</li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
