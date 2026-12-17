"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { scale, stageStyle } from "@/components/portfolio/stage";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT ME" },
  { href: "/systems", label: "PROJECTS" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname intentionally re-runs effect to close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      style={stageStyle}
      className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-hairline)]/60 bg-[hsl(var(--background))]/80 backdrop-blur-lg transition-colors duration-300"
    >
      <div
        style={scale}
        className="site-nav mx-auto flex h-[88px] items-center justify-between px-6 md:px-11 lg:h-[calc(88*var(--s))] lg:w-[calc(1620*var(--s))] lg:px-[calc(44*var(--s))]"
      >
        <Link
          href="/"
          className="text-xl tracking-[-0.02em] md:text-2xl lg:text-[calc(28*var(--s))]"
          aria-label="Home"
        >
          <span className="font-semibold text-[hsl(var(--yellow))]">0x</span>
          <span className="font-extrabold text-[hsl(var(--foreground))]">HUZAIFA</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-[24px] lg:gap-[calc(26*var(--s))]">
          <nav
            className="hidden items-center gap-[18px] md:flex lg:gap-[calc(20*var(--s))]"
            aria-label="Main"
          >
            {navItems.map((item, i) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <div
                  key={item.href}
                  className="flex items-center gap-[18px] lg:gap-[calc(20*var(--s))]"
                >
                  {i > 0 && (
                    <span className="h-3.5 w-px bg-[var(--ink-a12)] lg:h-[calc(15*var(--s))]" />
                  )}
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "text-[15px] font-semibold tracking-[0.02em] transition-all duration-200 lg:text-[calc(18*var(--s))]",
                      active
                        ? "text-[hsl(var(--yellow))] drop-shadow-[0_0_12px_rgba(246,242,60,0.3)]"
                        : "text-[hsl(var(--foreground))]/70 hover:text-[hsl(var(--foreground))]",
                    )}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Theme Toggle Button */}
          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden items-center gap-[9px] rounded-full bg-[hsl(var(--yellow))] px-[22px] py-[13px] text-sm font-bold tracking-[0.03em] text-[#111111] shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-[2px] hover:bg-[hsl(var(--yellow-deep))] hover:shadow-[0_0_20px_rgba(246,242,60,0.35)] md:inline-flex lg:gap-[calc(9*var(--s))] lg:px-[calc(24*var(--s))] lg:py-[calc(14*var(--s))] lg:text-[calc(16*var(--s))]"
          >
            LET&apos;S TALK
            <ArrowRight
              className="h-[15px] w-[15px] lg:h-[calc(16*var(--s))] lg:w-[calc(16*var(--s))]"
              strokeWidth={2.4}
            />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass-strong)] backdrop-blur-md transition-colors hover:border-[hsl(var(--yellow))]/40 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5 text-[hsl(var(--foreground))]" />
            ) : (
              <Menu className="h-5 w-5 text-[hsl(var(--foreground))]" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="mx-6 mb-4 rounded-[24px] border border-[var(--glass-border)] bg-[var(--surface-glass-strong)] p-3 shadow-[var(--shadow)] backdrop-blur-xl md:hidden"
          aria-label="Mobile"
        >
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-2xl px-4 py-3 text-sm font-semibold tracking-[0.02em] transition-colors",
                  active
                    ? "bg-[hsl(var(--yellow))]/15 text-[hsl(var(--yellow))]"
                    : "text-[hsl(var(--foreground))] hover:bg-[var(--ink-a04)]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--yellow))] px-5 py-3 text-sm font-bold tracking-[0.03em] text-[#111111]"
          >
            LET&apos;S TALK
            <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
          </Link>
        </nav>
      )}
    </header>
  );
}
