"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Loader2, MessageSquare, Send, Sparkles, X } from "lucide-react";
import type { AssistantReply, AssistantSuggestion } from "@/lib/assistant";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  suggestions?: AssistantSuggestion[];
  followUps?: string[];
}

const INITIAL_CHIPS = [
  "Website for my business",
  "AI workflow automation",
  "Custom CRM or dashboard",
  "How do pricing & timelines work?",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hi! Tell me what you want to build—such as a business website, AI workflow automation, custom CRM, or analytics dashboard—and I can point you to the right solution.",
  followUps: INITIAL_CHIPS,
};

export function CustomerAssistantWidget() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [open, setOpen] = useState(false);
  const [scrolledPastMobileHero, setScrolledPastMobileHero] = useState(false);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (open) {
      setOpen(false);
    }
  }
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const msgSeqRef = useRef(1);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastMobileHero(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const createMsgId = (prefix: string) => {
    const seq = msgSeqRef.current;
    msgSeqRef.current = seq + 1;
    return `${prefix}-${seq}`;
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open, isSending]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (trimmed.length < 2 || isSending) return;

    const userMsg: ChatMessage = {
      id: createMsgId("u"),
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsSending(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = (await response.json()) as Partial<AssistantReply> & {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: createMsgId("a-err"),
            role: "assistant",
            text:
              data.error ||
              "I could not process that right now. You can browse our services or start your project brief directly.",
            suggestions: [
              {
                label: "Start Your Project",
                href: "/start-your-project",
                variant: "primary",
              },
              { label: "Explore Services", href: "/services", variant: "secondary" },
            ],
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: createMsgId("a"),
          role: "assistant",
          text: data.reply!,
          suggestions: data.suggestions,
          followUps: data.followUps,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: createMsgId("a-net"),
          role: "assistant",
          text: "Network connection issue while fetching an answer. You can still explore our services or submit your brief directly.",
          suggestions: [
            {
              label: "Start Your Project",
              href: "/start-your-project",
              variant: "primary",
            },
          ],
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const lastMessageId = messages[messages.length - 1]?.id;

  const hideLauncherAtMobileTopHero =
    pathname === "/" && !scrolledPastMobileHero && !open;

  return (
    <>
      {/* Floating Bottom-Right Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="shivora-assistant-panel"
        aria-label={open ? "Close SHIVORA Assistant" : "Open SHIVORA Assistant"}
        className={cn(
          "fixed bottom-4 right-4 z-40 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#A855F7]/50 bg-[#130B24]/95 px-3.5 text-xs font-semibold text-[#F8FAFC] shadow-[0_12px_36px_rgba(11,7,22,0.75)] backdrop-blur-md transition-all hover:border-[#22D3EE]/70 sm:bottom-6 sm:right-6 sm:px-4",
          open && "hidden sm:inline-flex",
          hideLauncherAtMobileTopHero &&
            "pointer-events-none translate-y-2 opacity-0 sm:pointer-events-auto sm:translate-y-0 sm:opacity-100"
        )}
      >
        {open ? (
          <>
            <X className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
            <span className="hidden sm:inline">Close Guide</span>
          </>
        ) : (
          <>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22D3EE]" />
            </span>
            <MessageSquare className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
            <span className="hidden sm:inline">Ask SHIVORA</span>
          </>
        )}
      </button>

      {/* Responsive Bottom-Right Assistant Panel */}
      {open && (
        <section
          id="shivora-assistant-panel"
          role="dialog"
          aria-label="SHIVORA Automated Project Guide"
          className="fixed inset-x-3 bottom-3 z-40 flex max-h-[78dvh] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B0716]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:inset-x-auto sm:bottom-22 sm:right-6 sm:w-[385px] sm:max-h-[540px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#130B24] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#22D3EE]/35 bg-[#1A0F2E] text-[#22D3EE]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F8FAFC]">
                  SHIVORA Assistant
                </p>
                <p className="text-[11px] text-slate-400">
                  Automated Solution Guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                launcherRef.current?.focus();
              }}
              aria-label="Close assistant"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0B0716] text-slate-300 transition-colors hover:border-[#A855F7]/60 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Conversation Log */}
          <div
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((msg) => {
              const isLast = msg.id === lastMessageId;
              return (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col gap-2",
                    msg.role === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px]",
                      msg.role === "user"
                        ? "border border-[#A855F7]/40 bg-[#A855F7]/20 text-[#F8FAFC]"
                        : "border border-white/10 bg-[#130B24] text-slate-200"
                    )}
                  >
                    <p>{msg.text}</p>

                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-2.5">
                        {msg.suggestions.map((sug) => (
                          <Link
                            key={`${msg.id}-${sug.href}-${sug.label}`}
                            href={sug.href}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-opacity hover:opacity-90",
                              sug.variant === "primary"
                                ? "bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white"
                                : "border border-white/15 bg-[#0B0716] text-slate-200 hover:border-[#22D3EE]/50"
                            )}
                          >
                            <span>{sug.label}</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {msg.role === "assistant" &&
                    isLast &&
                    !isSending &&
                    msg.followUps &&
                    msg.followUps.length > 0 && (
                      <div className="flex max-w-full flex-wrap gap-1.5 pt-0.5">
                        {msg.followUps.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => void sendMessage(chip)}
                            className="rounded-lg border border-white/10 bg-[#1A0F2E]/70 px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-[#22D3EE]/50 hover:text-[#F8FAFC]"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}

            {isSending && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#130B24] px-3.5 py-2 text-xs text-slate-300">
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>Checking services &amp; solutions...</span>
                </div>
              </div>
            )}

            <div ref={logEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-white/10 bg-[#130B24] p-3"
          >
            <div className="flex items-center gap-2">
              <label htmlFor="assistant-message-input" className="sr-only">
                Ask a question about SHIVORA services
              </label>
              <input
                ref={inputRef}
                id="assistant-message-input"
                type="text"
                maxLength={400}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about websites, AI, CRMs, or timelines..."
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#0B0716] px-3 py-2 text-base text-[#F8FAFC] placeholder:text-slate-500 sm:text-sm"
              />
              <button
                type="submit"
                disabled={isSending || input.trim().length < 2}
                aria-label="Send message"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
