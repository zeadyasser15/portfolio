"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile, scanLines, stats } from "@/lib/data";

function Terminal() {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let lineIndex = 0;
    let charIndex = 0;
    let cancelled = false;

    function typeNext() {
      if (cancelled) return;
      if (lineIndex >= scanLines.length) {
        setDone(true);
        return;
      }
      const current = scanLines[lineIndex];
      if (charIndex <= current.length) {
        setTyped(current.slice(0, charIndex));
        charIndex++;
        setTimeout(typeNext, 14 + Math.random() * 18);
      } else {
        setVisibleLines((prev) => [...prev, current]);
        setTyped("");
        charIndex = 0;
        lineIndex++;
        setTimeout(typeNext, 180);
      }
    }
    const start = setTimeout(typeNext, 500);
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
  }, []);

  return (
    <div className="rounded-xl border border-border bg-surface/80 backdrop-blur-sm shadow-2xl shadow-black/40 overflow-hidden font-mono text-[13px] leading-relaxed">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border-soft bg-surface-2">
        <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
        <span className="ml-3 text-ink-500 text-xs">zeyad@redteam: ~/recon</span>
      </div>
      <div className="p-5 min-h-[220px]">
        {visibleLines.map((line, i) => (
          <div key={i} className="text-ink-300">
            {line.startsWith("$") ? (
              <span className="text-signal">{line}</span>
            ) : line.startsWith("PORT") ? (
              <span className="text-ink-500">{line}</span>
            ) : (
              line
            )}
          </div>
        ))}
        {!done && (
          <div className="text-ink-300">
            {typed}
            <span className="inline-block w-2 h-3.5 bg-signal ml-0.5 animate-pulse align-middle" />
          </div>
        )}
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-1"
          >
            <span className="text-amber">{profile.name}</span>
            <span className="text-ink-500"> — {profile.role}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 scanline-grid noise-mask opacity-70 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative grid md:grid-cols-[1.15fr_1fr] gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber border border-amber/30 bg-amber-dim/40 rounded-full px-3 py-1 mb-7"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-semibold text-[2.6rem] leading-[1.05] sm:text-6xl md:text-[3.6rem] text-ink-100 text-balance"
          >
            Securing systems,
            <br />
            <span className="text-signal">one exploit</span> at a time.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 text-ink-300 text-lg leading-relaxed max-w-xl"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-signal text-ink font-medium px-6 py-3 rounded-lg hover:bg-signal/90 transition-colors"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-border text-ink-100 font-medium px-6 py-3 rounded-lg hover:border-signal/50 hover:text-signal transition-colors"
            >
              Get in touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-lg"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl text-ink-100">{s.value}</div>
                <div className="text-xs text-ink-500 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
