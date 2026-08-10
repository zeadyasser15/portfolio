"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Eyebrow";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certs" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Eyebrow>Training log</Eyebrow>
        <h2 className="font-display text-3xl md:text-4xl text-ink-100 font-semibold max-w-2xl text-balance">
          Certifications on record.
        </h2>

        <div className="mt-12 rounded-xl border border-border overflow-hidden">
          {certifications.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className={`flex flex-wrap items-center justify-between gap-3 px-6 py-4 ${
                i % 2 === 0 ? "bg-surface/50" : "bg-surface-2/40"
              } hover:bg-surface-2 transition-colors`}
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-signal w-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="text-ink-100 font-medium text-sm">{c.name}</div>
                  <div className="text-ink-500 text-xs mt-0.5">{c.authority}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                {c.score && <span className="text-amber">{c.score}</span>}
                <span className="text-ink-500">{c.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
