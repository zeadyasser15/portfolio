"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Eyebrow";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Eyebrow>Case files</Eyebrow>
        <h2 className="font-display text-3xl md:text-4xl text-ink-100 font-semibold max-w-2xl text-balance">
          Projects & lab reports.
        </h2>

        <div className="mt-12 space-y-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="rounded-xl border border-border bg-surface/50 hover:border-signal/30 transition-colors p-7 md:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-amber border border-amber/30 bg-amber-dim/30 rounded-full px-2.5 py-0.5">
                      {p.tag}
                    </span>
                    <span className="font-mono text-[11px] text-ink-500">{p.period}</span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl text-ink-100">{p.title}</h3>
                </div>
              </div>

              <p className="text-ink-300 leading-relaxed max-w-3xl">{p.description}</p>

              <ul className="mt-5 space-y-2">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-sm text-ink-300">
                    <span className="text-signal mt-0.5">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[11px] text-ink-500 bg-surface-2 border border-border-soft rounded-md px-2.5 py-1"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
