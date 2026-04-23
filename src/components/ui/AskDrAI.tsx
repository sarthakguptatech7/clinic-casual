"use client";

/**
 * <AskDrAI /> — floating chat widget that asks the Savine-hosted Dr. AI agent.
 *
 * Talks to the Next.js API route at /api/ask, which in turn proxies to the
 * Savine platform (https://savine.in/api/v1/tasks). The API key lives on the
 * server — never in this component.
 *
 * Placement: mounted in app/layout.tsx, next to <FloatingWhatsApp />.
 */

import { useState, useRef, useEffect, useCallback, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, X, Stethoscope } from "lucide-react";

type Role = "user" | "ai" | "error";
interface ChatMessage { id: string; role: Role; text: string; }

const SUGGESTIONS = [
  "What is homeopathy?",
  "Can you help with chronic migraines?",
  "What happens in a first consultation?",
  "Is homeopathy safe during pregnancy?",
];

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "ai",
  text:
    "Hi, I'm Dr. AI — Dr. Vikrant's virtual concierge. I can answer general questions about homeopathy and help you decide whether to book. I can't diagnose or prescribe — only Dr. Vikrant can.",
};

export default function AskDrAI() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Appear 3.5s after mount — after WhatsApp has done its bounce, so the two
  // floating widgets don't fight for attention.
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 3500);
    return () => clearTimeout(t);
  }, []);

  // Autoscroll to bottom when messages or loading state change.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  // Focus the input when the panel opens.
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);

  const send = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", text: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages((m) => [
          ...m,
          {
            id: crypto.randomUUID(),
            role: "error",
            text: data?.error || "Something went wrong. Please try again.",
          },
        ]);
      } else {
        setMessages((m) => [
          ...m,
          { id: crypto.randomUUID(), role: "ai", text: String(data.answer || "").trim() },
        ]);
      }
    } catch (e) {
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "error",
          text: "Network error. Please check your connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const onSubmit = (e: FormEvent) => { e.preventDefault(); send(input); };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  if (!mounted) return null;

  return (
    <>
      {/* Floating launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="launcher"
            type="button"
            onClick={() => setOpen(true)}
            initial={{ scale: 0.7, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.7, opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            aria-label="Ask Dr. AI"
            className="fixed bottom-6 right-[13rem] sm:right-[14rem] z-[90] flex items-center h-11 rounded-full px-4 text-white shadow-strong bg-gradient-to-r from-[#4a8f73] to-leaf-green hover:opacity-95 group"
          >
            <Sparkles size={18} className="shrink-0" />
            <span className="hidden sm:inline-block ml-2 font-medium text-[15px] whitespace-nowrap">
              Ask Dr. AI
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Slide-up panel */}
      <AnimatePresence>
        {open && (
          <>
            {/* Click-outside overlay on mobile */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[95] bg-black/20 sm:hidden"
            />
            <motion.div
              key="panel"
              role="dialog"
              aria-label="Ask Dr. AI chat"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="fixed z-[95] bottom-4 right-4 left-4 sm:left-auto sm:bottom-24 sm:right-6 sm:w-[380px] max-h-[78vh] sm:max-h-[560px] bg-white rounded-2xl shadow-strong flex flex-col overflow-hidden border border-black/5"
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-black/5 bg-gradient-to-r from-[#f4faf7] to-white">
                <div className="w-9 h-9 rounded-full bg-leaf-green/10 flex items-center justify-center">
                  <Stethoscope size={18} className="text-leaf-green" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-jakarta font-semibold text-[15px] text-off-black leading-tight">
                    Dr. AI
                  </div>
                  <div className="font-inter text-[11px] text-off-black/50 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-leaf-green animate-pulse" />
                    Online · not a substitute for a real consultation
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="p-1.5 rounded-md hover:bg-black/5 text-off-black/60"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {messages.map((m) => (
                  <MessageBubble key={m.id} msg={m} />
                ))}
                {loading && <TypingBubble />}
              </div>

              {/* Suggestions — only when conversation is fresh */}
              {messages.length === 1 && !loading && (
                <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="text-[12px] px-2.5 py-1 rounded-full bg-black/5 hover:bg-black/10 text-off-black/80 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Composer */}
              <form onSubmit={onSubmit} className="border-t border-black/5 p-3 flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Ask about a condition, remedy, or consultation…"
                  rows={1}
                  maxLength={1000}
                  className="flex-1 resize-none bg-black/[0.03] rounded-xl px-3 py-2 text-[14px] placeholder:text-off-black/40 focus:outline-none focus:ring-2 focus:ring-leaf-green/30 max-h-32"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send"
                  className="shrink-0 w-10 h-10 rounded-xl bg-leaf-green text-white flex items-center justify-center disabled:opacity-40 hover:bg-leaf-green/90 transition-colors"
                >
                  <Send size={16} />
                </button>
              </form>
              <div className="px-3 pb-3 text-[10.5px] text-off-black/40 leading-tight">
                For medical emergencies call 102 or visit the nearest hospital.
                Dr. AI answers general questions only — not a diagnosis.
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser  = msg.role === "user";
  const isError = msg.role === "error";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={[
          "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-wrap",
          isUser  ? "bg-leaf-green text-white rounded-br-sm"
          : isError ? "bg-red-50 text-red-800 border border-red-100"
          :           "bg-black/[0.04] text-off-black rounded-bl-sm",
        ].join(" ")}
      >
        {msg.text}
      </div>
    </motion.div>
  );
}

function TypingBubble() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-start"
    >
      <div className="bg-black/[0.04] rounded-2xl rounded-bl-sm px-3.5 py-3 flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
            className="w-1.5 h-1.5 rounded-full bg-off-black/50"
          />
        ))}
      </div>
    </motion.div>
  );
}
