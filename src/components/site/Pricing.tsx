import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";

const includes = [
  "Unlimited project posts & submissions",
  "AI-assisted startup submission assessment",
  "Side-by-side prototype review",
  "Milestone escrow with admin-mediated disputes",
  "Auto-generated 3 / 6 / 12-milestone contracts",
  "NDA + IP-assignment built into signing",
  "In-platform messaging, interviews & offers",
  "One-click conversion to long-term or full-time",
];

const tiers = [
  {
    type: "Posting & submissions",
    fee: "Free",
    unit: "",
    desc: "Post challenges, receive submissions, review work, and interview candidates without an upfront posting fee.",
    surface: "bg-white text-[#121110] border-[#121110]/12",
    eyebrow: "bg-[#cef4d4] text-[#121110]",
    muted: "text-[#433f3a]",
  },
  {
    type: "Milestone contracts",
    fee: "15%",
    unit: "per release",
    desc: "Flat platform commission billed to the startup for each milestone escrow release. Builders receive the full milestone amount. Invoiced automatically with a 7-day due window.",
    surface: "pb-on-dark bg-[#121110] text-[#f9f8f5] border-[#121110] pb-shadow-dark",
    eyebrow: "bg-[#ff5c16] text-[#121110]",
    muted: "text-white/75",
    featured: true,
  },
  {
    type: "Full-time placement",
    fee: "8.33%",
    unit: "one-time",
    desc: "One-month equivalent of first-year base salary, charged once when a builder accepts a full-time employment offer. No fee if the offer isn't accepted.",
    surface: "bg-[#ebe4ff] text-[#121110] border-[#24124a]/15",
    eyebrow: "bg-[#24124a] text-white",
    muted: "text-[#24124a]/80",
  },
];

export const Pricing = () => (
  <section id="pricing" className="bg-[#f5f3ee] py-20 sm:py-28 md:py-32 border-t border-[#121110]/10">
    <div className="container">
      <Reveal className="max-w-3xl mb-14">
        <span className="inline-flex items-center rounded-full bg-[#121110] text-white px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">
          Pricing
        </span>
        <h2 className="pb-display-condensed text-[clamp(2.5rem,5.8vw,5rem)] text-[#121110]">
          Free to post.{" "}
          <span className="inline-block bg-[#ff5c16] text-[#121110] px-2.5 sm:px-3.5 pb-1 rounded-2xl -rotate-1">
            Pay when you hire.
          </span>
        </h2>
        <p className="mt-6 text-[#433f3a] max-w-2xl text-base sm:text-lg leading-relaxed">
          No subscriptions or per-seat fees. Posting and review are free. A 15% platform commission
          applies to milestone releases; a separate 8.33% placement fee applies when a full-time
          offer is accepted.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {tiers.map((t, i) => (
          <Reveal key={t.type} delay={i * 80} className="h-full">
            <article
              className={`pb-card-lift relative h-full rounded-[2rem] p-8 md:p-10 border flex flex-col ${t.surface}`}
            >
              {t.featured && (
                <span className="absolute -top-3.5 left-8 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#c7b4ff] text-[#121110] px-3 py-1 rounded-full border border-[#121110]/12">
                  Milestone fee
                </span>
              )}
              <span
                className={`inline-flex w-fit items-center rounded-full px-3 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.12em] mb-6 ${t.eyebrow}`}
              >
                {t.type}
              </span>
              <div className="flex items-baseline gap-2.5 mb-5">
                <span className="pb-display-condensed text-6xl md:text-7xl leading-none">
                  {t.fee}
                </span>
                {t.unit && (
                  <span className={`pb-mono text-xs ${t.muted}`}>{t.unit}</span>
                )}
              </div>
              <p className={`text-[15px] leading-relaxed ${t.muted}`}>{t.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal variant="scale">
        <div className="rounded-[2.25rem] border border-[#121110]/12 bg-white p-8 sm:p-10 md:p-12 pb-shadow-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <h3 className="pb-display-tight text-3xl md:text-4xl text-[#121110] mb-4">
              What every contract includes.
            </h3>
            <p className="text-[#433f3a] mb-8 leading-relaxed">
              Posting is free. Milestone releases and accepted full-time offers have separate fees,
              shown above. Review the applicable terms before agreeing to an engagement.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/register/startup"
                className="pb-pill-dark inline-flex items-center gap-2 h-12 px-6 text-sm sm:text-base font-semibold"
              >
                <span>Post a project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#faq"
                className="pb-pill-outline inline-flex items-center h-12 px-6 text-sm sm:text-base font-semibold"
              >
                See the FAQ
              </a>
            </div>
          </div>

          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[15px] text-[#121110] bg-[#f5f3ee] rounded-2xl p-3.5 border border-[#121110]/6"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff5c16] text-[#121110]">
                  <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                </span>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <p className="mt-8 text-center pb-mono text-xs text-[#666059]">
        No upfront posting fee. Milestone and full-time placement fees have separate terms above.
      </p>
    </div>
  </section>
);
