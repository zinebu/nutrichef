"use client";

import { cn } from "@/lib/utils/cn";
import { forwardRef, type ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition-all duration-200 active:scale-95 disabled:pointer-events-none disabled:opacity-100 disabled:bg-[#F2F2F7] disabled:text-[#AEAEB2] disabled:border-transparent disabled:shadow-none disabled:[&_svg]:text-[#AEAEB2] disabled:[&_.rubie-sparkle]:bg-[#F2F2F7]",
          variant === "primary" && "bg-accent text-white hover:bg-accent/90 shadow-sm",
          variant === "secondary" && "bg-white text-foreground border border-[#F3D7DD]",
          variant === "ghost" && "bg-white text-foreground border border-[#F3D7DD]",
          variant === "danger" && "bg-white text-foreground border border-[#F3D7DD] hover:bg-[#FFF7F5]",
          size === "sm" && "h-[52px] px-4 text-sm",
          size === "md" && "h-[52px] px-5 text-sm",
          size === "lg" && "h-[52px] px-6 text-base",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
