import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";

const founders = {
  tag: "For founders",
  title: "Find builders through relevant work.",
  bullets: [
    "Describe a Crypto/Web3, AI, or Robotics challenge",
    "Review prototypes and supporting work",
    "Shortlist and interview candidates",
    "Agree the next scope of work",
  ],
  cta: { label: "Post a challenge", to: "/register/startup" },
};

const builders = {
  tag: "For builders",
  title: "Let your work make the introduction.",
  bullets: [
    "Explore challenges that match your skills",
    "Share repositories, demos, and walkthroughs",
    "Explain your approach and contribution",
    "Discuss project or longer-term opportunities",
  ],
  cta: { label: "Join as a builder", to: "/register/builder" },
};

const Card = ({ data, dark }: { data: typeof founders; dark?: boolean }) => (
  <article
    className={`pb-card-lift relative overflow-hidden rounded-[2.25rem] p-8 sm:p-11 md:p-12 flex flex-col h-full border ${
      dark
        ? "pb-on-dark bg-[#160b29] text-[#f9f8f5] border-white/12 pb-shadow-dark"
        : "bg-[#c7b4ff] text-[#121110] border-[#121110]/12 pb-shadow-card"
    }`}
  >
    {/* Subtle diagonal corner shape */}
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -right-16 -top-16 h-48 w-64 rounded-[2.5rem] -rotate-12 ${
        dark ? "bg-[#ff5c16]/85" : "bg-white/45"
      }`}
    />

    <div className="relative z-10 flex flex-col h-full">
      <span
        className={`inline-flex w-fit items-center rounded-full px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-6 ${
          dark ? "bg-[#c7b4ff] text-[#121110]" : "bg-[#121110] text-white"
        }`}
      >
        {data.tag}
      </span>

      <h3 className="pb-display-condensed text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.94] mb-8 max-w-[14ch]">
        {data.title}
      </h3>

      <ul className={`space-y-3.5 mb-10 ${dark ? "text-white/85" : "text-[#121110]/85"}`}>
        {data.bullets.map((b) => (
          <li key={b} className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                dark ? "bg-[#ff5c16] text-[#121110]" : "bg-[#121110] text-[#c7b4ff]"
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
            </span>
            <span className="text-[15px] font-medium leading-snug">{b}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <Link
          to={data.cta.to}
          className={`inline-flex items-center justify-center gap-2 h-12 sm:h-14 px-7 text-base font-semibold ${
            dark ? "pb-pill-light" : "pb-pill-dark"
          }`}
        >
          <span>{data.cta.label}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </article>
);

export const AudienceSplit = () => (
  <section className="bg-[#f5f3ee] py-20 sm:py-28 md:py-32">
    <div className="container">
      <Reveal className="max-w-3xl mb-14">
        <span className="inline-flex items-center rounded-full bg-[#ffe1d1] text-[#121110] border border-[#121110]/10 px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">
          Two sides, one loop
        </span>
        <h2 className="pb-display-condensed text-[clamp(2.5rem,5.8vw,4.9rem)] text-[#121110]">
          Built for founders and builders.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Reveal variant="left" className="h-full">
          <Card data={founders} />
        </Reveal>
        <Reveal variant="right" delay={100} className="h-full">
          <Card data={builders} dark />
        </Reveal>
      </div>
    </div>
  </section>
);
