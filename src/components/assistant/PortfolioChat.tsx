"use client";

import { ArrowUp, LoaderCircle, Sparkles, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolioProfile } from "@/data/portfolio";
import type { ChatApiResponse, ChatMessage } from "@/lib/ai/chat.types";
import { cn } from "@/lib/utils";

type LocalMessage = ChatMessage & {
  id: string;
  persist?: boolean;
};

const initialMessages: LocalMessage[] = [
  {
    id: "assistant-welcome",
    role: "assistant",
    content:
      "I can tell you about the systems I've built, how I work, or whether I'm the right fit for what you're planning. What would you like to know?",
    persist: false,
  },
];

export function PortfolioChat() {
  const [messages, setMessages] = useState<LocalMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollAreaRef.current;

    if (!container) {
      return;
    }

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  });

  const submitMessage = async (rawMessage: string) => {
    const message = rawMessage.trim();

    if (!message || isSubmitting) {
      return;
    }

    const history = messages
      .filter((item) => item.persist !== false)
      .map<ChatMessage>(({ role, content }) => ({
        role,
        content,
      }))
      .slice(-8);

    const userMessage: LocalMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
      persist: true,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          messages: history,
        }),
      });

      const result =
        ((await response.json().catch(() => null)) as ChatApiResponse | null) ??
        null;
      const failureMessage =
        result && !result.success ? result.message : undefined;

      if (!response.ok || !result?.success) {
        setErrorMessage(
          failureMessage ||
            "The assistant could not respond right now. Please try again.",
        );
        return;
      }

      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.reply,
          persist: true,
        },
      ]);
    } catch {
      setErrorMessage(
        "Something went wrong while contacting the assistant. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[linear-gradient(135deg,rgba(59,130,246,0.12),transparent_58%),var(--surface-card)] p-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[hsl(var(--yellow))]/15 text-[hsl(var(--yellow-ink))]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] font-bold text-[hsl(var(--yellow-ink))]">
              Live assistant
            </p>
            <p className="mt-2 text-sm leading-6 text-[hsl(var(--text-secondary))]">
              Ask about projects, architecture, experience, or how{" "}
              {portfolioProfile.name.split(" ")[0]} approaches delivery.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={scrollAreaRef}
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm",
              message.role === "assistant"
                ? "rounded-bl-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[hsl(var(--foreground))]"
                : "ml-auto rounded-br-md border border-[hsl(var(--yellow))]/30 bg-[hsl(var(--yellow))]/12 text-[hsl(var(--foreground))]",
            )}
          >
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
        ))}

        {messages.length <= 2 ? (
          <div className="flex flex-wrap gap-2">
            {portfolioProfile.suggestedQuestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => submitMessage(question)}
                disabled={isSubmitting}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-3 py-2 text-left text-xs leading-5 text-[hsl(var(--text-secondary))] transition-colors hover:border-[hsl(var(--yellow))]/50 hover:text-[hsl(var(--yellow-ink))] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {question}
              </button>
            ))}
          </div>
        ) : null}

        {isSubmitting ? (
          <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-[var(--border-hairline)] bg-[var(--surface-card)] px-4 py-3 text-sm text-[hsl(var(--text-secondary))]">
            <span className="inline-flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin text-[hsl(var(--yellow-ink))]" />
              Thinking through the best answer...
            </span>
          </div>
        ) : null}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submitMessage(input);
        }}
        className="space-y-3"
      >
        {errorMessage ? (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-2xl border border-[hsl(var(--destructive))]/30 bg-[hsl(var(--destructive))]/10 px-4 py-3 text-sm leading-6 text-[hsl(var(--destructive-foreground))]"
          >
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--destructive))]" />
            <p className="text-[hsl(var(--foreground))]">{errorMessage}</p>
          </div>
        ) : null}

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-3">
          <label className="sr-only" htmlFor="assistant-chat-input">
            Ask the portfolio assistant a question
          </label>
          <textarea
            id="assistant-chat-input"
            value={input}
            rows={3}
            disabled={isSubmitting}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void submitMessage(input);
              }
            }}
            placeholder="Ask about projects, experience, architecture, or your product idea..."
            className="w-full resize-none bg-transparent px-1 py-1 text-sm leading-6 text-[hsl(var(--foreground))] outline-none placeholder:text-[hsl(var(--muted-foreground))]/65 disabled:cursor-not-allowed disabled:opacity-70"
          />

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
            <p className="text-xs leading-5 text-[hsl(var(--muted-foreground))]">
              Server-side AI with portfolio-aware context
            </p>

            <button
              type="submit"
              disabled={isSubmitting || !input.trim()}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--yellow))] text-[#111111] shadow-[0_0_10px_rgba(246,242,60,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(246,242,60,0.5)] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Send message"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
