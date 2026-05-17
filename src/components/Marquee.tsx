"use client";

const items = [
  "Lorem Services",
  "Ipsum Planning",
  "Dolor Management",
  "Amet Advisory",
  "Design / Build",
  "Consectetur Strategy",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-white/7 bg-ink py-6 overflow-hidden">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="font-display text-2xl font-semibold tracking-tight text-bone-dim md:text-3xl">
              {t}
            </span>
            <span className="text-ember text-xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
