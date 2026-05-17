"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "12", label: "Service Categories" },
  { value: "5", label: "Regional Offices" },
  { value: "98%", label: "Client Retention" },
];

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgA = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const imgB = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const tag = useTransform(scrollYProgress, [0, 1], ["40%", "-40%"]);

  return (
    <section
      ref={ref}
      id="story"
      className="relative overflow-hidden bg-ink py-28 scroll-mt-20 md:py-40"
    >
      {/* drifting ghost word */}
      <motion.span
        style={{ x: tag }}
        className="pointer-events-none absolute -top-4 left-0 select-none font-display text-[16vw] font-extrabold leading-none text-stroke opacity-[0.06]"
      >
        SINCE THE START
      </motion.span>

      <div className="shell grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
        {/* parallax image stack */}
        <div className="relative h-[480px] md:h-[640px]">
          <motion.div
            style={{ y: imgA }}
            className="absolute left-0 top-0 h-[62%] w-[68%] overflow-hidden"
          >
            <img
              src="/img/frame.jpg"
              alt="Steel framework construction"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            style={{ y: imgB }}
            className="absolute bottom-0 right-0 h-[58%] w-[58%] overflow-hidden border-[6px] border-ink"
          >
            <img
              src="/img/facade.jpg"
              alt="Modern commercial building facade"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute right-2 top-6 z-10 bg-ember px-5 py-4">
            <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ink">
              The New
              <br />
              Path Way
            </span>
          </div>
        </div>

        {/* copy */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-ember" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ember">
                Our Story
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
              Built by dealmakers.
              <br />
              <span className="text-stroke-ember">Driven by results.</span>
            </h2>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-bone-dim">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-bone-dim">
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-white/8 bg-white/5">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-ink p-6"
              >
                <div className="font-display text-4xl font-extrabold text-ember">
                  {s.value}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-steel">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
