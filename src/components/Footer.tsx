"use client";

const portfolio = [
  "Category A",
  "Category B",
  "Category C",
  "Category D",
  "Category E",
  "Category F",
  "Category G",
  "Category H",
];

const company = ["About Us", "Our Team", "Services", "News", "Careers"];

const socials = ["Facebook", "LinkedIn", "Instagram", "YouTube"];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/7 bg-ink-soft pt-20">
      <div className="shell">
        <div className="grid grid-cols-2 gap-10 pb-16 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="flex h-10 w-10 items-center justify-center border border-ember/60 text-ember">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                <path
                  d="M1 15L8 1L15 15M5 15L8 9L11 15"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </span>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-bone-dim">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-ember">
              Portfolio
            </h4>
            <ul className="space-y-2.5">
              {portfolio.map((p) => (
                <li key={p}>
                  <a
                    href="#portfolio"
                    className="text-[13px] text-bone-dim transition-colors hover:text-bone"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-ember">
              Company
            </h4>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c}>
                  <a
                    href="#story"
                    className="text-[13px] text-bone-dim transition-colors hover:text-bone"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-ember">
              Newsletter
            </h4>
            <p className="mb-4 text-[13px] text-bone-dim">
              Stay up to date on all our projects and news.
            </p>
            <div className="flex border border-white/12">
              <input
                placeholder="Your email"
                className="w-full bg-transparent px-3 py-2.5 text-[13px] text-bone outline-none placeholder:text-steel"
              />
              <button className="bg-ember px-4 text-ink transition-colors hover:bg-bone">
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M1 7H13M13 7L8 2M13 7L8 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </button>
            </div>
            <div className="mt-6 flex gap-4">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[12px] font-medium text-steel transition-colors hover:text-ember"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* giant logotype */}
      <div className="select-none overflow-hidden border-t border-white/7 py-8">
        <h2 className="text-center font-display text-[15vw] font-extrabold leading-[0.8] tracking-[-0.04em] text-stroke uppercase">
          ACME BUILD
        </h2>
      </div>

      <div className="border-t border-white/7">
        <div className="shell flex flex-col items-center justify-between gap-3 py-7 text-[12px] text-steel md:flex-row">
          <p>
            © {new Date().getFullYear()} Acme Build Corporation. AZ
            ROC License #000000
          </p>
          <p>Lorem Ipsum · Dolor Sit Amet · Consectetur Adipiscing</p>
        </div>
      </div>
    </footer>
  );
}
