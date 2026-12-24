"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { CherryLogo } from "./CherryLogo";

interface MobileHeaderProps {
  title?: string;
  showLogo?: boolean;
  handwritten?: boolean;
  showBack?: boolean;
  action?: React.ReactNode;
  className?: string;
  compactTitle?: boolean;
}

export function MobileHeader({
  title,
  showLogo,
  handwritten,
  showBack,
  action,
  className,
  compactTitle,
}: MobileHeaderProps) {
  const router = useRouter();

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-background/85 backdrop-blur-xl px-4 pt-safe",
        className
      )}
    >
      <div className="flex items-center justify-between h-14 max-w-lg mx-auto">
        <div className="flex items-center gap-1 min-w-0 flex-1">
          {showBack && (
            <button
              onClick={() => router.back()}
              className="p-2 -ml-2 min-h-11 min-w-11 rounded-full active:bg-surface transition-colors shrink-0"
              aria-label="Retour"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          {showLogo ? (
            <CherryLogo size="md" animate />
          ) : title ? (
            <h1
              className={cn(
                "truncate",
                compactTitle
                  ? "text-[20px] leading-[26px] font-semibold text-[#2B2320] tracking-[-0.02em]"
                  : handwritten
                  ? "page-title"
                  : "page-title font-sans"
              )}
            >
              {title}
            </h1>
          ) : null}
        </div>
        {action && <div className="shrink-0 ml-2">{action}</div>}
      </div>
    </header>
  );
}
