"use client";

import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "90%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.58, 0.9]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  // Mouse parallax for the accent card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mx.set(x * 14);
      my.set(y * 10);
    }
    window.addEventListener("mousemove", onMove);

    // Bulletproof video loading handler for cached videos
    const video = videoRef.current;
    if (video) {
      if (video.readyState >= 3) {
        setVideoLoaded(true);
      }
      const handleCanPlay = () => setVideoLoaded(true);
      video.addEventListener("canplay", handleCanPlay);
      video.play().catch(() => { });

      return () => {
        window.removeEventListener("mousemove", onMove);
        video.removeEventListener("canplay", handleCanPlay);
      };
    }

    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative h-[100svh] overflow-hidden bg-[#0c0c0d]"
    >
      {/* LAYER 1 — background video */}
      <motion.div
        style={{ scale: videoScale }}
        className="absolute inset-0 will-change-transform"
      >
        {/* fallback image while video loads */}
        <img
          src="/img/hero.jpg"
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${videoLoaded ? "opacity-0" : "opacity-100"}`}
        />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className={`h-full w-full object-cover transition-opacity duration-1000 ${videoLoaded ? "opacity-100" : "opacity-0"}`}
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>

        {/* gradient overlays */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[#0c0c0d]/60 via-[#0c0c0d]/30 to-[#0c0c0d]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0c0d]/70 via-transparent to-[#0c0c0d]/20" />
      </motion.div>

      {/* LAYER 2 — subtle grid lines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="grid"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M80 0H0V80"
                fill="none"
                stroke="#c8612d"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* LAYER 3 — content */}
      <motion.div
        style={{ y: titleY, opacity: fade }}
        className="relative z-10 shell flex h-full flex-col justify-between pt-28 pb-8 md:pt-32 md:pb-10"
      >
        {/* ── top area: tagline + heading + subtext + CTAs ── */}
        <div className="flex flex-1 flex-col justify-center pb-8 md:pb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mb-5 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-ember" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.36em] text-ember md:text-[11px]">
              Design / Build / Develop
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(1.7rem,3.8vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#f4f1ea]">
            {["The Nation\u2019s Leading", "Boutique Construction"].map(
              (line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: 0.5 + i * 0.12,
                      duration: 1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              )
            )}
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.74,
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block text-ember"
              >
                &amp; Consulting Firm.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-5 max-w-md text-[13px] leading-relaxed text-[#d8d3c7] md:text-[14px]"
          >
            Forging a new path for commercial developers and business owners
            nationwide — from raising capital to handing over the keys.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8 }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group relative overflow-hidden bg-ember px-7 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0c0c0d] md:text-[12px]"
            >
              <span className="relative z-10 transition-colors duration-400 group-hover:text-[#0c0c0d]">Break Ground With Us</span>
              <span className="absolute inset-0 -translate-x-full bg-[#f4f1ea] transition-transform duration-400 group-hover:translate-x-0" />
            </a>
            <a
              href="#portfolio"
              className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f4f1ea] md:text-[12px]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/20 transition-colors group-hover:border-ember md:h-10 md:w-10">
                <svg width="10" height="10" viewBox="0 0 11 11" fill="none">
                  <path
                    d="M1 10L10 1M10 1H2M10 1V9"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </span>
              View Our Work
            </a>
          </motion.div>
        </div>

        {/* ── bottom area: stat badges ── */}
         <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.8 }}
          className="grid grid-cols-3 border border-[#f4f1ea]/8"
        >
          {[
            { value: "$300M+", label: "Contracting Completed" },
            { value: "8", label: "Industry Verticals" },
            { value: "3", label: "Offices Nationwide" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={`bg-[#0c0c0d]/50 px-4 py-4 backdrop-blur-sm md:px-6 md:py-5 ${i < 2 ? "border-r border-[#f4f1ea]/8" : ""
                }`}
            >
              <div className="font-display text-lg font-extrabold text-ember md:text-2xl">
                {s.value}
              </div>
              <div className="mt-0.5 text-[8px] uppercase tracking-[0.12em] text-steel md:text-[10px]">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* LAYER 4 — mouse-parallax accent card (desktop) */}
      <motion.div
        style={{ x: sx, y: sy, opacity: fade }}
        className="absolute right-10 top-1/2 z-10 hidden w-[200px] -translate-y-1/2 border border-[#f4f1ea]/8 bg-[#141416]/60 p-6 backdrop-blur-lg lg:block xl:right-20"
      >
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-ember">
          Trusted Partner
        </div>
        <p className="mt-2 text-[12px] leading-snug text-[#d8d3c7]">
          From financing to city approvals, tenant ID, design &amp; build — one
          partner across the entire lifecycle.
        </p>
      </motion.div>

      {/* scroll cue — positioned above stat bar */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-[88px] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 md:bottom-[96px]"
      >
        <span className="text-[8px] uppercase tracking-[0.3em] text-steel md:text-[9px]">
          Scroll
        </span>
        <div className="flex h-7 w-[14px] justify-center rounded-full border border-[#f4f1ea]/20 pt-1">
          <span className="scroll-cue h-1 w-1 rounded-full bg-ember" />
        </div>
      </motion.div>
    </section>
  );
}
