import { ArrowRight, ClipboardList, Code2, Handshake, Scale } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    icon: ClipboardList,
    title: "Define the challenge",
    body: "Describe the problem, deliverables, timeline, and what a strong solution should demonstrate.",
    surface: "bg-[#ff5c16] text-[#121110]",
    badge: "bg-[#121110] text-[#f9f8f5]",
    muted: "text-[#121110]/80",
  },
  {
    n: "02",
    icon: Code2,
    title: "Review submitted work",
    body: "Builders share prototypes, repositories, demos, and walkthroughs relevant to your challenge.",
    surface: "bg-[#c7b4ff] text-[#121110]",
    badge: "bg-[#121110] text-[#f9f8f5]",
    muted: "text-[#121110]/80",
  },
  {
    n: "03",
    icon: Scale,
    title: "Compare the evidence",
    body: "Assess submissions against your brief, shortlist candidates, and interview where useful.",
    surface: "bg-[#cef4d4] text-[#121110]",
    badge: "bg-[#121110] text-[#f9f8f5]",
    muted: "text-[#121110]/80",
  },
  {
    n: "04",
    icon: Handshake,
    title: "Agree the next step",
    body: "Choose a builder and agree on scope, milestones, and contract terms for the work ahead.",
    surface: "bg-[#121110] text-[#f9f8f5] pb-on-dark",
    badge: "bg-[#ff5c16] text-[#121110]",
    muted: "text-white/75",
  },
];

export const HowItWorks = () => (
  <section id="how" className="relative bg-[#f5f3ee] py-20 sm:py-28 md:py-32">
    <div className="container">
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#121110] text-white px-3.5 py-1 pb-mono text-[10px] uppercase tracking-[0.14em] mb-5">
            The loop
          </span>
          <h2 className="pb-display-condensed text-[clamp(2.5rem,5.8vw,4.9rem)] text-[#121110] max-w-[14ch]">
            From a real challenge to an informed hiring decision.
          </h2>
        </div>
        <p className="text-base sm:text-lg text-[#433f3a] max-w-sm leading-relaxed">
          A clear brief, reviewable work, and a direct path to choosing the right builder.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.n} delay={idx * 75} className="h-full">
              <article
                className={`pb-card-lift h-full rounded-[2rem] p-7 sm:p-8 flex flex-col justify-between min-h-[290px] border border-[#121110]/10 ${s.surface}`}
              >
                <div className="flex items-center justify-between mb-12">
                  <span
                    className={`inline-flex items-center justify-center rounded-full px-3 py-1 pb-mono text-xs font-semibold ${s.badge}`}
                  >
                    {s.n}
                  </span>
                  <Icon className="h-6 w-6 opacity-90" strokeWidth={1.85} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="pb-display-tight text-2xl sm:text-[1.7rem] mb-3">
                    {s.title}
                  </h3>
                  <p className={`text-[15px] leading-relaxed ${s.muted}`}>{s.body}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-current/15 flex items-center justify-between pb-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
                  <span>Step {s.n}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
