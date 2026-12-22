import { cn } from "@/lib/utils/cn";
import { APP_NAME } from "@/lib/constants";
import { CherryIcon } from "./CherryIcon";

interface CherryLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animate?: boolean;
}

const sizes = {
  sm: { icon: 20, text: "text-2xl" },
  md: { icon: 26, text: "text-3xl" },
  lg: { icon: 32, text: "text-4xl" },
  xl: { icon: 40, text: "text-5xl" },
};

export function CherryLogo({ size = "md", className, animate = false }: CherryLogoProps) {
  const s = sizes[size];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 leading-none text-foreground",
        animate && "animate-logo-in",
        className
      )}
    >
      <CherryIcon size={s.icon} />
      <span
        aria-label={APP_NAME}
        className={cn(s.text, "font-sans font-bold tracking-tight")}
      >
        rub<span aria-hidden className="wordmark-i">ı</span>e
      </span>
    </div>
  );
}
