"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const services = [
  {
    n: "01",
    title: "Lorem Contracting",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    img: "/img/crane.jpg",
  },
  {
    n: "02",
    title: "Ipsum Planning",
    desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    img: "/img/blueprint.jpg",
  },
  {
    n: "03",
    title: "Dolor Management",
    desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    img: "/img/interior.jpg",
  },
  {
    n: "04",
    title: "Amet Advisory",
    desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    img: "/img/aerial.jpg",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="services"
      className="relative bg-ink-soft py-28 scroll-mt-20 md:py-40"
    >
      <div className="shell">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-ember" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ember">
                What We Do
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.02em]">
              Four ways we
              <br />
              move projects forward.
            </h2>
          </div>
          <p className="max-w-xs text-[14px] leading-relaxed text-bone-dim">
            From raising capital to handing over the keys — a single partner
            across the entire lifecycle of your build.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.85fr]">
          {/* interactive rows */}
          <div className="border-t border-white/9">
            {services.map((s, i) => (
              <div
                key={s.n}
                onMouseEnter={() => setActive(i)}
                className="group relative cursor-pointer border-b border-white/9"
              >
                <motion.div
                  className="absolute inset-0 bg-ember"
                  initial={false}
                  animate={{ scaleY: active === i ? 1 : 0 }}
                  style={{ originY: 1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
                <div className="relative flex items-start gap-5 px-5 py-7 transition-all duration-300 md:gap-6 md:px-8 md:py-9">
                  <span
                    className={`font-display text-sm font-bold transition-colors ${
                      active === i ? "text-ink" : "text-ember"
                    }`}
                  >
                    {s.n}
                  </span>
                  <div className="flex-1">
                    <h3
                      className={`font-display text-2xl font-extrabold tracking-tight transition-colors md:text-4xl ${
                        active === i ? "text-ink" : "text-bone"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <motion.p
                      initial={false}
                      animate={{
                        height: active === i ? "auto" : 0,
                        opacity: active === i ? 1 : 0,
                        marginTop: active === i ? 14 : 0,
                      }}
                      className="max-w-md overflow-hidden text-[14px] leading-relaxed text-ink/80"
                    >
                      {s.desc}
                    </motion.p>
                  </div>
                  <span
                    className={`mt-1 transition-all duration-300 ${
                      active === i
                        ? "rotate-0 text-ink"
                        : "-rotate-45 text-steel"
                    }`}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10H16M16 10L11 5M16 10L11 15"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* preview image */}
          <div className="relative hidden h-full min-h-[460px] overflow-hidden lg:block">
            {services.map((s, i) => (
              <motion.div
                key={s.n}
                initial={false}
                animate={{
                  opacity: active === i ? 1 : 0,
                  scale: active === i ? 1 : 1.08,
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-bone">
                    {s.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
