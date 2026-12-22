import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  active?: boolean;
}

export function Badge({ children, className, onClick, active }: BadgeProps) {
  const Component = onClick ? "button" : "span";
  return (
    <Component
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full transition-all",
        active && "ring-2 ring-accent ring-offset-1 ring-offset-background",
        onClick && "min-h-11 cursor-pointer p-1 active:scale-95"
      )}
    >
      <span className={cn("inline-flex h-8 items-center rounded-full px-3 text-xs font-medium", className)}>
        {children}
      </span>
    </Component>
  );
}
