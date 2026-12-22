import { cn } from "@/lib/utils/cn";

interface CherryIconProps {
  className?: string;
  size?: number;
}

export function CherryIcon({ className, size = 24 }: CherryIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <rect width="512" height="512" rx="76" fill="var(--accent-soft)" />
      <path d="M284 129c4 16 10 22 26 26-16 4-22 10-26 26-4-16-10-22-26-26 16-4 22-10 26-26Z" fill="var(--coral)" />
      <path d="M256 199c-1-9 3-17 11-22" fill="none" stroke="var(--coral)" strokeWidth="5" strokeLinecap="round" />
      <path d="M197 251c5-36 29-54 59-54s54 18 59 54" fill="var(--coral)" />
      <circle cx="244" cy="238" r="5.5" fill="var(--foreground)" />
      <circle cx="268" cy="238" r="5.5" fill="var(--foreground)" />
      <path d="M112 233c17 0 28 18 56 30 30 13 62 17 88 17s58-4 88-17c28-12 39-30 56-30 20 0 26 17 21 36-16 54-76 114-165 114S107 323 91 269c-5-19 1-36 21-36Z" fill="var(--coral)" />
    </svg>
  );
}
