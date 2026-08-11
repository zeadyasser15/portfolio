"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eyebrow } from "./Eyebrow";
import { certifications } from "@/lib/data";

function CertCard({ cert }: { cert: (typeof certifications)[number] }) {
  return (
    <div className="shrink-0 w-[280px] md:w-[320px] rounded-xl border border-border bg-surface/60 hover:border-signal/40 transition-colors overflow-hidden group">
      <div className="relative h-[190px] md:h-[210px] w-full bg-white">
        <Image
          src={cert.image}
          alt={cert.name}
          fill
          sizes="320px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-4 border-t border-border-soft">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
            {cert.date}
          </span>
          {cert.score && (
            <span className="font-mono text-[10px] text-amber">{cert.score}</span>
          )}
        </div>
        <h3 className="text-ink-100 text-sm font-medium leading-snug">{cert.name}</h3>
        <p className="text-ink-500 text-xs mt-1">{cert.authority}</p>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  duration = 42,
}: {
  items: typeof certifications;
  direction?: "left" | "right";
  duration?: number;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex gap-5 w-max"
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((cert, i) => (
          <CertCard key={`${cert.name}-${i}`} cert={cert} />
        ))}
      </motion.div>
    </div>
  );
}

export function Certifications() {
  const mid = Math.ceil(certifications.length / 2);
  const row1 = certifications.slice(0, mid);
  const row2 = certifications.slice(mid);

  return (
    <section id="certs" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-10 mb-12">
        <Eyebrow>Training log</Eyebrow>
        <h2 className="font-display text-3xl md:text-4xl text-ink-100 font-semibold max-w-2xl text-balance">
          Certifications on record.
        </h2>
      </div>

      <div className="space-y-5">
        <MarqueeRow items={row1} direction="left" duration={38} />
        <MarqueeRow items={row2} direction="right" duration={44} />
      </div>
    </section>
  );
}
