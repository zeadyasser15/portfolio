"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#projects", label: "projects" },
  { href: "#certs", label: "certs" },
  { href: "#contact", label: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 h-16">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm text-ink-100">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
          </span>
          ZY<span className="text-signal">.</span>sec
        </a>

        <div className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wider uppercase">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink-300 hover:text-signal transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 border border-signal/40 text-signal px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full hover:bg-signal hover:text-ink transition-colors"
        >
          Initiate contact
        </a>
      </nav>
    </motion.header>
  );
}
