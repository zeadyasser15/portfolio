"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Eyebrow";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Eyebrow>Capabilities</Eyebrow>
        <h2 className="font-display text-3xl md:text-4xl text-ink-100 font-semibold max-w-2xl text-balance">
          Skill inventory, scanned and categorized.
        </h2>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group rounded-xl border border-border bg-surface/60 hover:bg-surface hover:border-signal/30 transition-colors p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base text-ink-100">{group.title}</h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500 group-hover:text-signal transition-colors">
                  {group.note}
                </span>
              </div>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-ink-300 font-mono"
                  >
                    <span className="text-signal/70">›</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
