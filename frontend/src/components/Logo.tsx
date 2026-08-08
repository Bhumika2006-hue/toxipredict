import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7" className="fill-primary" />
      <path
        d="M16 6L24.66 11V21L16 26L7.34 21V11L16 6Z"
        stroke="var(--primary-foreground)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.4" fill="var(--primary-foreground)" />
      <path
        d="M16 6V13.6M24.66 11L16 16M7.34 11L16 16M16 26V18.4M7.34 21L13 17.8M24.66 21L19 17.8"
        stroke="var(--primary-foreground)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function Logo({ className, wordmarkClassName }: { className?: string; wordmarkClassName?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className={cn("font-serif text-lg font-semibold tracking-tight", wordmarkClassName)}>
        ToxiPredict
      </span>
    </span>
  );
}
