"use client";

import { motion } from "framer-motion";
import { Mail, Link2, Terminal, Phone } from "lucide-react";
import { Eyebrow } from "./Eyebrow";
import { profile } from "@/lib/data";

const LINKS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", value: "/in/zeadyasser15", href: profile.linkedin, icon: Link2 },
  { label: "GitHub", value: "/zeadyasser15", href: profile.github, icon: Terminal },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="rounded-2xl border border-border bg-surface/60 p-10 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 scanline-grid noise-mask opacity-40 pointer-events-none" />

          <div className="relative">
            <Eyebrow>Open channel</Eyebrow>
            <h2 className="font-display text-3xl md:text-5xl text-ink-100 font-semibold max-w-2xl text-balance">
              Let&apos;s talk security, systems, or your next build.
            </h2>
            <p className="mt-5 text-ink-300 max-w-xl leading-relaxed">
              Open to internships, freelance security work, and collaborations —
              whether it&apos;s a penetration test, network hardening, or a product
              your team needs built.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-xl">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  target={l.label !== "Phone" && l.label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface-2/50 px-4 py-3.5 hover:border-signal/40 hover:bg-surface-2 transition-colors"
                >
                  <l.icon className="h-4 w-4 text-signal shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                      {l.label}
                    </div>
                    <div className="text-ink-100 text-sm truncate">{l.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
