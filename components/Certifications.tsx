"use client";

import Image from "next/image";
import { Eyebrow } from "./Eyebrow";
import { certifications } from "@/lib/data";

function CertCard({ cert }: { cert: (typeof certifications)[number] }) {
  return (
    <div className="shrink-0 w-[280px] md:w-[320px] mr-5 rounded-xl border border-border bg-surface/60 hover:border-signal/40 transition-colors overflow-hidden group">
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

export function Certifications() {
  const doubled = [...certifications, ...certifications];

  return (
    <section id="certs" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-10 mb-12">
        <Eyebrow>Training log</Eyebrow>
        <h2 className="font-display text-3xl md:text-4xl text-ink-100 font-semibold max-w-2xl text-balance">
          Certifications on record.
        </h2>
      </div>

      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track" style={{ animationDuration: "60s" }}>
          {doubled.map((cert, i) => (
            <CertCard key={`${cert.name}-${i}`} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
