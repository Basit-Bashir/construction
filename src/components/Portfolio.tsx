"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    cat: "Category A",
    title: "Lorem Ipsum Project",
    img: "/img/p1.jpg",
  },
  {
    cat: "Category B",
    title: "Dolor Sit Amet",
    img: "/img/p2.jpg",
  },
  {
    cat: "Category C",
    title: "Consectetur Build",
    img: "/img/p3.jpg",
  },
  {
    cat: "Category D",
    title: "Adipiscing Complex",
    img: "/img/p4.jpg",
  },
  {
    cat: "Category E",
    title: "Eiusmod Facilities",
    img: "/img/p5.jpg",
  },
  {
    cat: "Category F",
    title: "Tempor Residences",
    img: "/img/p6.jpg",
  },
  {
    cat: "Category G",
    title: "Incididunt Retail",
    img: "/img/p7.jpg",
  },
  {
    cat: "Category H",
    title: "Labore Developments",
    img: "/img/p8.jpg",
  },
];

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-78%"]);

  return (
    <section id="portfolio" ref={ref} className="relative h-[420vh] bg-ink">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        {/* header */}
        <div className="shell flex w-full items-end justify-between pt-20 pb-6">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-ember" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ember">
                Portfolio
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.02em]">
              A diverse track record.
            </h2>
          </div>
          <span className="hidden font-display text-sm text-steel md:block">
            Scroll to explore →
          </span>
        </div>

        {/* horizontal track */}
        <motion.div
          style={{ x }}
          className="flex flex-1 items-center gap-8 pl-8 pr-8 will-change-transform md:gap-10 md:pl-16 md:pr-16 xl:pl-20"
        >
          {projects.map((p, i) => (
            <article
              key={p.cat}
              className="group relative h-[56vh] w-[78vw] shrink-0 overflow-hidden sm:w-[52vw] md:w-[34vw]"
            >
              <img
                src={p.img}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute left-0 top-0 m-5 flex h-10 w-10 items-center justify-center border border-bone/30 font-display text-xs font-bold text-bone">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ember">
                  {p.cat}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight text-bone md:text-3xl">
                  {p.title}
                </h3>
                <div className="mt-4 h-px w-0 bg-ember transition-all duration-500 group-hover:w-full" />
              </div>
            </article>
          ))}

          {/* end card */}
          <div className="flex h-[56vh] w-[78vw] shrink-0 flex-col items-start justify-center bg-ember p-10 sm:w-[52vw] md:w-[34vw]">
            <span className="font-display text-5xl font-extrabold leading-[0.95] text-ink md:text-6xl">
              Your project,
              <br />
              next.
            </span>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 border border-ink/40 px-7 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ember"
            >
              Start a Conversation
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1 13L13 1M13 1H3M13 1V11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
