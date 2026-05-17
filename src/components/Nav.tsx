"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const links = [
  { label: "Story", href: "#story" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 60));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      className="fixed top-0 left-0 right-0 z-[120]"
    >
      <div
        className={`transition-all duration-500 ${solid
            ? "bg-ink/80 backdrop-blur-xl border-b border-white/6"
            : "bg-transparent"
          }`}
      >
        <nav className="shell flex items-center justify-between py-5">
          <a href="#top" className="group flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-ember/60 text-ember transition-colors group-hover:bg-ember group-hover:text-ink">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M1 15L8 1L15 15M5 15L8 9L11 15"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </span>
            <span className={`font-display text-[15px] font-semibold tracking-tight leading-none transition-colors duration-300 ${solid ? "text-bone" : "text-[#f4f1ea]"}`}>
              ACME BUILD
              <span className={`block text-[9px] font-normal tracking-[0.32em] transition-colors duration-300 ${solid ? "text-steel" : "text-[#d8d3c7]"}`}>
                CORPORATION
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`group relative text-[13px] font-medium tracking-wide transition-colors ${
                    solid
                      ? "text-bone-dim hover:text-bone"
                      : "text-[#d8d3c7] hover:text-[#f4f1ea]"
                  }`}
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-ember transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="tel:555-000-1234"
              className={`hidden text-[13px] font-medium tracking-wide transition-colors hover:text-ember lg:block ${
                solid ? "text-bone-dim" : "text-[#d8d3c7]"
              }`}
            >
              555&nbsp;000&nbsp;1234
            </a>
            <a
              href="#contact"
              className={`group relative hidden overflow-hidden border px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] md:block transition-all duration-300 ${
                solid
                  ? "border-bone/20 text-bone hover:text-ink"
                  : "border-[#f4f1ea]/20 text-[#f4f1ea] hover:text-[#0c0c0d]"
              }`}
            >
              <span className={`relative z-10 transition-colors duration-300 ${
                solid ? "group-hover:text-ink" : "group-hover:text-[#0c0c0d]"
              }`}>
                Start a Project
              </span>
              <span className={`absolute inset-0 -translate-y-full transition-transform duration-300 group-hover:translate-y-0 ${
                solid ? "bg-ember" : "bg-[#f4f1ea]"
              }`} />
            </a>
            <button
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
            >
              <span
                className={`h-px w-6 transition-all ${
                  solid ? "bg-bone" : "bg-[#f4f1ea]"
                } ${open ? "translate-y-[6px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-6 transition-all ${
                  solid ? "bg-bone" : "bg-[#f4f1ea]"
                } ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-px w-6 transition-all ${
                  solid ? "bg-bone" : "bg-[#f4f1ea]"
                } ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </nav>

        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden border-t border-white/6 bg-ink px-6 md:hidden"
          >
            {links.map((l) => (
              <li key={l.href} className="border-b border-white/4">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-lg text-bone"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    </motion.header>
  );
}
