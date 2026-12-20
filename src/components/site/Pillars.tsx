import { ShieldCheck, Workflow, Coins, GitBranch } from "lucide-react";
import { Reveal } from "./Reveal";

const pillars = [
  {
    icon: Workflow,
    title: "Evidence before assumptions",
    body: "Review a builder's submission against the brief instead of relying on a résumé alone.",
    card: "bg-[#121110] text-[#f9f8f5] pb-on-dark",
    iconBox: "bg-[#ff5c16] text-[#121110]",
    muted: "text-white/72",
  },
  {
    icon: ShieldCheck,
    title: "Clear engagement terms",
    body: "Set scope, deliverables, and milestones before work begins.",
    card: "bg-white text-[#121110]",
    iconBox: "bg-[#c7b4ff] text-[#121110]",
    muted: "text-[#433f3a]",
  },
  {
    icon: Coins,
    title: "A path to further work",
    body: "After reviewing a submission, discuss a project contract or longer-term opportunity.",
    card: "bg-white text-[#121110]",
    iconBox: "bg-[#cef4d4] text-[#121110]",
    muted: "text-[#433f3a]",
  },
  {
    icon: GitBranch,
    title: "Skills matched to the challenge",
    body: "Describe the technical, research, and design skills your project needs.",
    card: "bg-[#160b29] text-[#f9f8f5] pb-on-dark",
    iconBox: "bg-[#c7b4ff] text-[#121110]",
    muted: "text-white/75",
  },
];

export const Pillars = () => (
  <section className="relative overflow-hidden bg-[#ff5c16] text-[#121110] py-20 sm:py-28 md:py-32">
    {/* Decorative diagonal lavender band */}
    <div
      className="pointer-events-none absolute -right-24 -top-24 h-64 w-[460px] rounded-[3rem] bg-[#c7b4ff] opacity-90 -rotate-12"
      aria-hidden="true"
    />
    <div
      className="pointer-events-none absolute -left-20 -bottom-24 h-56 w-80 rounded-[3rem] bg-[#121110]/12 rotate-12"
      aria-hidden="true"
    />

    <div className="container relative">
      <Reveal className="max-w-3xl mb-14">
        <span className="inline-flex items-center rounded-full bg-[#121110] text-white px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">
          Why it works
        </span>
        <h2 className="pb-display-condensed text-[clamp(2.5rem,5.8vw,5rem)] text-[#121110]">
          Choose builders on the strength of their work.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {pillars.map(({ icon: Icon, title, body, card, iconBox, muted }, idx) => (
          <Reveal key={title} delay={idx * 75} className="h-full">
            <article
              className={`pb-card-lift h-full rounded-[2rem] p-8 sm:p-10 border border-[#121110]/12 flex flex-col justify-between min-h-[250px] ${card}`}
            >
              <div className={`h-12 w-12 rounded-2xl flex items-center justify-center mb-10 ${iconBox}`}>
                <Icon className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
              </div>
              <div>
                <h3 className="pb-display-tight text-2xl sm:text-3xl mb-3">{title}</h3>
                <p className={`text-[15px] sm:text-base leading-relaxed max-w-md ${muted}`}>
                  {body}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
