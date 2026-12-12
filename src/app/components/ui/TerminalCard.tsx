"use client";

import { motion } from "framer-motion";

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string; accent?: boolean }
  | { kind: "kv"; k: string; v: string }
  | { kind: "status"; text: string };

const LINES: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "pascal obiwumma, full-stack developer", accent: true },
  { kind: "cmd", text: "cat stack.txt" },
  { kind: "kv", k: "frontend", v: "Next.js · React · TypeScript" },
  { kind: "kv", k: "backend", v: "Node.js · Express · PostgreSQL" },
  { kind: "kv", k: "ai", v: "LLM APIs · ML pipelines" },
  { kind: "cmd", text: "status --now" },
  { kind: "status", text: "available for freelance & full-time roles" },
];

/** Hero visual: a terminal window that "prints" a short intro. */
export function TerminalCard() {
  return (
    <div className="relative">
      {/* glow behind the window */}
      <div className="absolute -inset-6 bg-primary-fixed-dim/10 blur-3xl rounded-full pointer-events-none" aria-hidden />
      <div
        role="img"
        aria-label="Terminal: Pascal Obiwumma, full-stack developer. Frontend: Next.js, React, TypeScript. Backend: Node.js, Express, PostgreSQL. AI: LLM APIs and ML pipelines. Available for freelance and full-time roles."
        className="relative rounded-xl border border-outline bg-surface-container-lowest/90 backdrop-blur shadow-2xl shadow-black/60 overflow-hidden"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-outline-variant bg-surface/80">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]/80" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E]/80" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]/80" />
          <span className="ml-3 font-code-sm text-[12px] text-on-surface-variant">pascal@portfolio: ~</span>
        </div>

        <div className="p-5 md:p-6 font-code-sm text-[13px] md:text-[13.5px] leading-7" aria-hidden>
          {LINES.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.22, duration: 0.3 }}
              className={line.kind === "cmd" && i > 0 ? "mt-3" : ""}
            >
              {line.kind === "cmd" && (
                <p className="text-heading">
                  <span className="text-primary-fixed-dim">~</span> <span className="text-primary">$</span> {line.text}
                </p>
              )}
              {line.kind === "out" && (
                <p className={line.accent ? "text-primary-fixed-dim" : "text-on-surface"}>{line.text}</p>
              )}
              {line.kind === "kv" && (
                <p className="text-on-surface">
                  <span className="inline-block w-20 text-on-surface-variant">{line.k}</span>
                  <span className="text-primary">→</span> {line.v}
                </p>
              )}
              {line.kind === "status" && (
                <p className="flex items-center gap-2 text-on-surface">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#28C840] opacity-70 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#28C840]" />
                  </span>
                  {line.text}
                </p>
              )}
            </motion.div>
          ))}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + LINES.length * 0.22 }}
            className="mt-3 text-heading caret"
          >
            <span className="text-primary-fixed-dim">~</span> <span className="text-primary">$</span>
          </motion.p>
        </div>
      </div>
    </div>
  );
}
