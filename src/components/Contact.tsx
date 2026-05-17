"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const offices = [
  {
    region: "North",
    city: "Metro City",
    lines: ["123 Lorem Street, Suite 100", "Metro City, ST 10001"],
  },
  {
    region: "West",
    city: "Sun Valley",
    lines: ["456 Ipsum Blvd. Suite 200", "Sun Valley, ST 20002"],
  },
  {
    region: "South",
    city: "Bay Harbor",
    lines: ["789 Dolor Avenue, Floor 3", "Bay Harbor, ST 30003"],
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative bg-ink py-28 scroll-mt-20 md:py-40">
      <div className="shell">
        <div className="mb-16">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-ember" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-ember">
              Let&apos;s Break Ground
            </span>
          </div>
          <h2 className="font-display text-[clamp(2.2rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">
            Start a conversation
            <br />
            about your <span className="text-ember">next project.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          {/* form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="border border-white/8 bg-ink-soft p-7 md:p-10"
          >
            {sent ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-ember">
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <path
                      d="M5 13.5L10.5 19L21 7"
                      stroke="#0c0c0d"
                      strokeWidth="2.4"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-extrabold">
                  Message received.
                </h3>
                <p className="mt-2 text-[14px] text-bone-dim">
                  Our team will be in touch shortly to break ground together.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="First Name" placeholder="Jane" />
                  <Field label="Last Name" placeholder="Doe" />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Email" placeholder="jane@company.com" />
                  <Field label="Phone" placeholder="(630) 000-0000" />
                </div>
                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                    Question or Comment
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full resize-none border border-white/10 bg-ink px-4 py-3 text-[14px] text-bone outline-none transition-colors placeholder:text-steel focus:border-ember"
                  />
                </div>
                <button
                  onClick={() => setSent(true)}
                  className="group relative w-full overflow-hidden bg-ember py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-ink"
                >
                  <span className="relative z-10">Send Message</span>
                  <span className="absolute inset-0 -translate-x-full bg-bone transition-transform duration-400 group-hover:translate-x-0" />
                  <span className="relative z-10" />
                </button>
              </div>
            )}
          </motion.div>

          {/* offices */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="text-[14px] leading-relaxed text-bone-dim">
                Contact us for more information or to get in touch about a
                potential project. We&apos;ll forge a path to make it happen.
              </p>
              <div className="mt-6 space-y-2">
                <a
                  href="tel:555-000-1234"
                  className="block font-display text-2xl font-extrabold transition-colors hover:text-ember"
                >
                  555 000 1234
                </a>
                <a
                  href="mailto:hello@acmebuild.com"
                  className="block text-[14px] text-bone-dim transition-colors hover:text-ember"
                >
                  hello@acmebuild.com
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden border border-white/8 bg-white/6 sm:grid-cols-3">
              {offices.map((o) => (
                <div key={o.region} className="bg-ink p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ember">
                    {o.region}
                  </span>
                  <h4 className="mt-1 font-display text-base font-bold">
                    {o.city}
                  </h4>
                  {o.lines.map((l) => (
                    <p key={l} className="mt-1 text-[12px] leading-snug text-steel">
                      {l}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full border border-white/10 bg-ink px-4 py-3 text-[14px] text-bone outline-none transition-colors placeholder:text-steel focus:border-ember"
      />
    </div>
  );
}
