"use client";

import {
  motion,
  useScroll,
  useTransform,
  MotionValue,
} from "framer-motion";
import { useRef } from "react";

const quote =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.35, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}
    </motion.span>
  );
}

export default function Quote() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = quote.split(" ");

  return (
    <section ref={ref} className="relative bg-ink-soft py-32 md:py-48">
      <div className="shell">
        <span className="font-display text-8xl leading-none text-ember">
          &ldquo;
        </span>
        <p className="-mt-6 font-display text-[clamp(1.6rem,4vw,3.4rem)] font-semibold leading-[1.22] tracking-[-0.01em]">
          {words.map((w, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <span key={i}>
                <Word progress={scrollYProgress} range={[start, end]}>
                  {w}
                </Word>
                {i < words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </p>
        <div className="mt-12 flex items-center gap-4">
          <span className="h-px w-12 bg-ember" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-bone-dim">
            Happy Client &mdash; Lorem Ipsum Partner
          </span>
        </div>
      </div>
    </section>
  );
}
