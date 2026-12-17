"use client";

import { Bot, X } from "lucide-react";
import { useState } from "react";
import { PortfolioChat } from "@/components/assistant/PortfolioChat";

export function ChatLauncher() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[hsl(var(--yellow))] text-[#111111] shadow-[0_0_20px_rgba(246,242,60,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_26px_rgba(246,242,60,0.6)]"
        aria-label={open ? "Close assistant" : "Ask me anything — AI assistant"}
      >
        {open ? <X className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
      </button>

      {open && (
        <div className="fixed bottom-21 right-5 z-50 flex h-[min(70vh,34rem)] w-[min(calc(100vw-2.5rem),24rem)] flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-2xl shadow-black/80 backdrop-blur-xl">
          <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] bg-[var(--surface-glass)] px-4 py-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--yellow))]/15 text-[hsl(var(--yellow-ink))]">
              <Bot className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[hsl(var(--foreground))]">Portfolio assistant</p>
              <p className="text-xs text-[hsl(var(--text-muted))]">
                Ask about systems, experience, and fit
              </p>
            </div>
          </div>
          <div className="flex min-h-0 flex-1 flex-col p-4">
            <PortfolioChat />
          </div>
        </div>
      )}
    </>
  );
}
