"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eyebrow } from "./Eyebrow";
import { profile } from "@/lib/data";

function AccessBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -3, y: 20 }}
      whileInView={{ opacity: 1, rotate: -2, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      whileHover={{ rotate: 0, scale: 1.015 }}
      className="relative w-full max-w-[340px] mx-auto md:mx-0"
    >
      <div className="rounded-2xl border border-border bg-surface shadow-2xl shadow-black/50 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border-soft bg-surface-2">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-signal">
            Access Badge
          </span>
          {profile.clearanceId && (
            <span className="font-mono text-[10px] text-ink-500">{profile.clearanceId}</span>
          )}
        </div>

        <div className="p-5">
          <div className="relative h-56 w-full rounded-lg overflow-hidden border border-border-soft">
            <Image
              src={profile.photo}
              alt={profile.fullName}
              fill
              sizes="340px"
              className="object-cover object-[center_8%] grayscale-[15%] contrast-[1.05]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-ink/70 backdrop-blur-sm rounded-full px-2.5 py-1 border border-signal/30">
              <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" />
              <span className="font-mono text-[10px] text-signal uppercase tracking-wider">
                verified
              </span>
            </div>
          </div>

          <div className="mt-4">
            <div className="font-display text-lg text-ink-100">{profile.fullName}</div>
            <div className="font-mono text-xs text-ink-500 mt-0.5">{profile.nameAr}</div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-[11px]">
            <div>
              <div className="text-ink-500 uppercase tracking-wider">Clearance</div>
              <div className="text-amber mt-0.5">RED TEAM</div>
            </div>
            <div>
              <div className="text-ink-500 uppercase tracking-wider">Base</div>
              <div className="text-ink-100 mt-0.5">{profile.location}</div>
            </div>
            <div>
              <div className="text-ink-500 uppercase tracking-wider">Cert</div>
              <div className="text-ink-100 mt-0.5">FortiGate NSE4</div>
            </div>
            <div>
              <div className="text-ink-500 uppercase tracking-wider">Status</div>
              <div className="text-signal mt-0.5">Active</div>
            </div>
          </div>
        </div>

        <div className="h-8 bg-surface-2 border-t border-border-soft flex items-center px-5">
          <div className="w-full h-2.5 rounded-sm bg-[repeating-linear-gradient(90deg,#232a37_0,#232a37_2px,transparent_2px,transparent_5px)]" />
        </div>
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-[1fr_1.2fr] gap-16 items-start">
        <AccessBadge />

        <div>
          <Eyebrow>About</Eyebrow>
          <h2 className="font-display text-3xl md:text-4xl text-ink-100 font-semibold text-balance">
            From lab exploits to production systems.
          </h2>

          <div className="mt-6 space-y-5 text-ink-300 leading-relaxed">
            <p>
              I&apos;m an IT student at {profile.university}, majoring in Red Teaming and
              offensive security. My work sits at the intersection of breaking things on
              purpose — running penetration tests, exploitation labs, and adversary
              emulation on Kali Linux — and understanding the infrastructure well enough
              to secure it: Cisco routing and switching, FortiGate firewalls, and
              enterprise network design.
            </p>
            <p>
              Outside of security labs, I lead technical work for{" "}
              <span className="text-ink-100 font-medium">AKZ</span>, a small team building
              management systems for clinics, hotels, cafés, and restaurants — which keeps
              me equally comfortable shipping real product UI as I am writing an Nmap scan
              script.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Red Teaming", "Network Security", "FortiGate NSE4", "Python Automation", "AKZ Team"].map(
              (tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs text-ink-300 border border-border rounded-full px-3.5 py-1.5"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
