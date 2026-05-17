"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    n: "01",
    title: "Discovery & Strategy",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    n: "02",
    title: "Planning & Design",
    desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    n: "03",
    title: "Build & Execute",
    desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    n: "04",
    title: "Deliver & Support",
    desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1.05]);

  return (
    <section
      id="process"
      ref={ref}
      className="relative overflow-hidden bg-ink py-28 scroll-mt-20 md:py-44"
    >
      {/* parallax bg */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/img/facade.jpg"
          alt="Architectural facade"
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
      </motion.div>

      <div className="shell relative">
        <div className="mb-20 max-w-2xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-ember" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ember">
              The New Path Way
            </span>
          </div>
          <h2 className="font-display text-[clamp(2rem,5vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.02em]">
            A framework that goes
            <br />
            beyond construction.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden border border-white/8 bg-white/6 md:grid-cols-2">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.1 }}
              className="group relative bg-ink p-9 transition-colors hover:bg-ink-soft md:p-12"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-display text-6xl font-extrabold text-stroke-ember transition-all md:text-7xl">
                  {s.n}
                </span>
                <h3 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">
                  {s.title}
                </h3>
              </div>
              <p className="mt-5 max-w-md text-[14px] leading-relaxed text-bone-dim">
                {s.desc}
              </p>
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-ember transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
