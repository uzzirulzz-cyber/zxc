"use client";

import { cn } from "@/lib/utils";

type LogoMarkProps = {
  size?: number;
  className?: string;
  rounded?: "sm" | "md" | "lg";
};

/**
 * Drip Again logo mark — black rounded square with a white "D",
 * royal-blue "A", and a small white hanger icon below the A.
 */
export function LogoMark({ size = 36, className, rounded = "lg" }: LogoMarkProps) {
  const radius = rounded === "lg" ? 9 : rounded === "md" ? 7 : 5;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      role="img"
      aria-label="Drip Again logo"
    >
      <rect width="64" height="64" rx={radius * (64 / 16)} fill="#111827" />
      {/* D — white, smooth curve */}
      <path
        d="M14 18 H26 C34 18 40 24 40 32 C40 40 34 46 26 46 H14 Z M22 25 V39 H26 C30 39 33 36 33 32 C33 28 30 25 26 25 Z"
        fill="#ffffff"
      />
      {/* A — royal blue, angular triangle */}
      <path d="M44 46 L50 18 L56 46 Z" fill="#2563EB" />
      <rect x="48" y="36" width="8" height="4" fill="#111827" />
      {/* Hanger icon — white, small, below the A */}
      <g transform="translate(40 50) scale(0.6)">
        <path
          d="M8 6 C8 4 9 3 10 3 C11 3 12 4 12 5 C12 6 11 7 10 7 L10 8 L18 12 C18 12 19 13 18 14 L2 14 C1 13 2 12 2 12 L10 8"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

type LogoProps = {
  size?: number;
  showText?: boolean;
  className?: string;
  textClassName?: string;
  tagline?: boolean;
};

/**
 * Full Drip Again lockup — logo mark + wordmark.
 * "DRIP" in foreground, "AGAIN" in royal blue.
 */
export function Logo({
  size = 36,
  showText = true,
  className,
  textClassName,
  tagline = false,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark size={size} />
      {showText && (
        <span className={cn("flex flex-col leading-none", textClassName)}>
          <span className="font-heading font-bold text-lg tracking-tight">
            Drip<span className="text-royal"> Again</span>
          </span>
          {tagline && (
            <span className="text-[10px] text-muted-foreground hidden sm:block">
              Premium resale fashion
            </span>
          )}
        </span>
      )}
    </span>
  );
}
