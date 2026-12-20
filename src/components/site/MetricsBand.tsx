import { Reveal } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Set the brief",
    body: "Define the problem, deliverables, and what a good result should show.",
    accent: "bg-[#ff5c16] text-[#121110]",
  },
  {
    number: "02",
    title: "See the work",
    body: "Compare prototypes and supporting materials submitted for your challenge.",
    accent: "bg-[#c7b4ff] text-[#121110]",
  },
  {
    number: "03",
    title: "Choose with context",
    body: "Use the work, your criteria, and conversations to guide your decision.",
    accent: "bg-[#cef4d4] text-[#121110]",
  },
];

export const MetricsBand = () => {
  return (
    <section className="pb-on-dark relative overflow-hidden bg-[#160b29] text-[#f9f8f5] py-20 sm:py-28 md:py-32">
      {/* Subtle architectural light grid */}
      <div className="absolute inset-0 pb-diagonal-grid-light opacity-55 pointer-events-none" aria-hidden="true" />

      {/* Diagonal orange & lavender corner geometry */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-[420px] rounded-[3rem] bg-[#ff5c16] opacity-90 -rotate-12"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 h-64 w-[380px] rounded-[3rem] bg-[#c7b4ff]/25 rotate-12"
        aria-hidden="true"
      />

      <div className="container relative">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#c7b4ff] text-[#121110] px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">
              Proof of work
            </span>
            <h2 className="pb-display-condensed text-[clamp(2.6rem,6vw,5.2rem)] text-white max-w-[12ch]">
              Make the work{" "}
              <span className="text-[#ff7a3d]">the proof.</span>
            </h2>
          </div>
          <p className="text-white/75 text-base sm:text-lg max-w-sm leading-relaxed">
            Make the challenge and the submitted work the center of the hiring conversation.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 90} className="h-full">
              <article className="pb-card-lift h-full rounded-[2rem] bg-white/[0.06] backdrop-blur-md border border-white/14 p-8 md:p-10 flex flex-col">
                <span
                  className={`inline-flex w-fit items-center rounded-full px-3.5 py-1 pb-mono text-xs font-semibold ${step.accent}`}
                >
                  {step.number}
                </span>
                <h3 className="pb-display-tight text-3xl text-white mt-10 mb-3">
                  {step.title}
                </h3>
                <p className="text-[15px] text-white/72 leading-relaxed">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
