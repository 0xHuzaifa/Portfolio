"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md";
}

export function ThemeToggle({ className, size = "md" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass)] opacity-0",
          size === "sm" ? "h-9 w-9" : "h-10 w-10 lg:h-[calc(44*var(--s))] lg:w-[calc(44*var(--s))]",
          className,
        )}
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "group relative flex items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass)] backdrop-blur-md transition-all duration-300 hover:border-[hsl(var(--yellow))]/50 hover:bg-[var(--surface-glass-strong)] hover:shadow-[0_0_16px_rgba(246,242,60,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--yellow))]",
        size === "sm" ? "h-9 w-9" : "h-10 w-10 lg:h-[calc(44*var(--s))] lg:w-[calc(44*var(--s))]",
        className,
      )}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <div className="relative h-4 w-4 lg:h-[calc(18*var(--s))] lg:w-[calc(18*var(--s))]">
        <Sun
          className={cn(
            "absolute inset-0 h-full w-full text-[hsl(var(--yellow))] transition-all duration-500",
            isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0",
          )}
        />
        <Moon
          className={cn(
            "absolute inset-0 h-full w-full text-[hsl(var(--text-primary))] transition-all duration-500",
            isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
          )}
        />
      </div>
    </button>
  );
}
