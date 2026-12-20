import { ArrowUpRight, Bot, Blocks, Cpu, FileCode2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";

const domains = [
  {
    number: "01",
    icon: Blocks,
    title: "Crypto & Web3",
    description: "Build the protocols and products moving value onchain.",
    examples: ["Smart contracts & DeFi", "Wallets & payments", "Chain infrastructure"],
    tools: ["Solidity", "Rust", "EVM", "Solana"],
    surface: "bg-[#121110] text-[#f9f8f5] pb-on-dark",
    iconBox: "bg-[#ff5c16] text-[#121110]",
    chip: "bg-white/10 text-white/90 border border-white/12",
    muted: "text-white/70",
    divider: "border-white/14",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Artificial intelligence",
    description: "Turn intelligent models into useful, reliable products.",
    examples: ["AI agents & automation", "Model evaluation", "Search & RAG systems"],
    tools: ["LLMs", "Agents", "RAG", "MLOps"],
    surface: "bg-[#c7b4ff] text-[#121110]",
    iconBox: "bg-[#121110] text-[#c7b4ff]",
    chip: "bg-white/70 text-[#121110] border border-[#121110]/10",
    muted: "text-[#24124a]/80",
    divider: "border-[#121110]/14",
  },
  {
    number: "03",
    icon: Bot,
    title: "Robotics",
    description: "Connect software, sensors and machines to the real world.",
    examples: ["Robot perception & control", "Autonomous systems", "Fleet software"],
    tools: ["ROS 2", "Computer vision", "Embedded", "Controls"],
    surface: "bg-[#cef4d4] text-[#121110]",
    iconBox: "bg-[#121110] text-[#cef4d4]",
    chip: "bg-white/75 text-[#121110] border border-[#121110]/10",
    muted: "text-[#121110]/75",
    divider: "border-[#121110]/14",
  },
];

const examples = [
  {
    domain: "Crypto & Web3",
    title: "Prototype a smart-wallet onboarding flow",
    details: "Wallet connection · transaction UX · testnet demo",
    bg: "bg-[#ffe1d1]",
    tagBg: "bg-[#ff5c16] text-[#121110]",
    icon: Blocks,
  },
  {
    domain: "AI",
    title: "Build a document-search assistant",
    details: "Retrieval workflow · sample data · evaluation plan",
    bg: "bg-[#ebe4ff]",
    tagBg: "bg-[#24124a] text-white",
    icon: Cpu,
  },
  {
    domain: "Robotics",
    title: "Create a robot telemetry dashboard",
    details: "Sensor data · status views · operator workflow",
    bg: "bg-[#cbe6ff]",
    tagBg: "bg-[#121110] text-white",
    icon: Bot,
  },
];

export const ProjectShowcase = () => (
  <div className="bg-[#f5f3ee]">
    {/* Example challenges */}
    <section id="projects" className="container py-20 sm:py-28 md:py-32">
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-[#ff5c16] text-[#121110] px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">
            Example challenges
          </span>
          <h2 className="pb-display-condensed text-[clamp(2.5rem,5.8vw,4.9rem)] text-[#121110]">
            What could your team build?
          </h2>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#433f3a] leading-relaxed">
            Illustrative project briefs—not live listings.
          </p>
        </div>

        <Link
          to="/browse"
          className="pb-pill-dark inline-flex w-fit items-center justify-center gap-2 h-12 sm:h-14 px-7 text-base font-semibold shrink-0"
        >
          <span>Browse projects</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {examples.map((example, idx) => {
          const Icon = example.icon;
          return (
            <Reveal key={example.domain} delay={idx * 80} className="h-full">
              <article
                className={`pb-card-lift h-full flex flex-col rounded-[2rem] p-3 border border-[#121110]/10 ${example.bg}`}
              >
                {/* Mockup top frame inside each colorful card */}
                <div className="rounded-[1.5rem] bg-white p-6 flex-1 flex flex-col border border-[#121110]/8">
                  <div className="flex items-center justify-between gap-2 mb-8">
                    <span
                      className={`rounded-full px-3 py-1 pb-mono text-[10px] font-semibold uppercase tracking-wider ${example.tagBg}`}
                    >
                      {example.domain}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f3ee] text-[#121110]">
                      <Icon className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="pb-display-tight text-2xl sm:text-[1.75rem] text-[#121110] leading-[1.06]">
                    {example.title}
                  </h3>
                  <div className="mt-auto pt-8">
                    <div className="flex items-center gap-2 border-t border-[#121110]/10 pt-4 text-sm text-[#433f3a]">
                      <FileCode2 className="h-4 w-4 shrink-0 text-[#666059]" aria-hidden="true" />
                      <span>{example.details}</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>

    {/* Build domains */}
    <section className="container pb-20 sm:pb-28 md:pb-32 pt-16 border-t border-[#121110]/10">
      <Reveal className="max-w-3xl mb-14">
        <span className="inline-flex items-center rounded-full bg-[#ebe4ff] text-[#24124a] border border-[#24124a]/15 px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">
          Build domains
        </span>
        <h2 className="pb-display-condensed text-[clamp(2.5rem,5.8vw,4.9rem)] text-[#121110]">
          Crypto/Web3. AI. Robotics.
        </h2>
        <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#433f3a] leading-relaxed">
          Frame challenges across decentralized technology, intelligent software, and robotics.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {domains.map(
          (
            {
              number,
              icon: Icon,
              title,
              description,
              examples: domainExamples,
              tools,
              surface,
              iconBox,
              chip,
              muted,
              divider,
            },
            idx
          ) => (
            <Reveal key={title} delay={idx * 85} className="h-full">
              <article
                className={`pb-card-lift h-full flex flex-col rounded-[2rem] p-7 sm:p-8 border border-[#121110]/10 ${surface}`}
              >
                <div className="flex items-center justify-between mb-10">
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center ${iconBox}`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className={`pb-mono text-xs font-semibold ${muted}`}>{number}</span>
                </div>

                <h3 className="pb-display-tight text-3xl mb-3">{title}</h3>
                <p className={`min-h-12 text-[15px] leading-relaxed ${muted}`}>
                  {description}
                </p>

                <ul className={`mt-7 space-y-2.5 border-t pt-6 text-[15px] font-medium ${divider}`}>
                  {domainExamples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className={`rounded-full px-3 py-1 pb-mono text-[11px] font-medium ${chip}`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <p className={`mt-4 text-xs pb-mono ${muted}`}>
                  Example project areas and tools
                </p>
              </article>
            </Reveal>
          )
        )}
      </div>
    </section>
  </div>
);
