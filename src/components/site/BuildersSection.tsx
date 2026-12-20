import { Bot, Blocks, Cpu } from "lucide-react";
import { Reveal } from "./Reveal";

const profiles = [
  {
    icon: Blocks,
    domain: "Crypto & Web3",
    title: "Protocol engineer",
    skills: ["Solidity", "Rust", "Smart contracts"],
    proof: "Repository · testnet demo · walkthrough",
    deck: "orange",
    iconWrap: "bg-[#ffe1d1] text-[#121110]",
    tagText: "text-[#d94306]",
  },
  {
    icon: Cpu,
    domain: "Artificial intelligence",
    title: "Applied AI engineer",
    skills: ["LLM applications", "Evaluation", "Data pipelines"],
    proof: "Prototype · evaluation notes · repository",
    deck: "lavender",
    iconWrap: "bg-[#ebe4ff] text-[#24124a]",
    tagText: "text-[#4b2aa0]",
  },
  {
    icon: Bot,
    domain: "Robotics",
    title: "Robotics software engineer",
    skills: ["ROS 2", "Computer vision", "Embedded systems"],
    proof: "Demo video · system notes · code sample",
    deck: "mint",
    iconWrap: "bg-[#cef4d4] text-[#121110]",
    tagText: "text-[#14532d]",
  },
];

export const BuildersSection = () => (
  <section id="builders" className="relative bg-[#ece8e0] py-20 sm:py-28 md:py-32 border-t border-[#121110]/10 overflow-hidden">
    <div className="container">
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#121110] text-[#f9f8f5] px-3.5 py-1 pb-mono text-[10px] uppercase tracking-[0.14em] mb-5">
            The talent
          </span>
          <h2 className="pb-display-condensed text-[clamp(2.5rem,5.8vw,4.9rem)] text-[#121110] max-w-[14ch]">
            Different skills. The same focus on{" "}
            <span className="inline-block bg-[#c7b4ff] text-[#121110] px-2.5 pb-1 rounded-2xl">
              evidence.
            </span>
          </h2>
        </div>
        <p className="text-base sm:text-lg text-[#433f3a] max-w-sm leading-relaxed">
          Illustrative profile examples show how builders can present relevant skills and work
          across Crypto/Web3, AI, and Robotics.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-7 pb-4">
        {profiles.map(({ icon: Icon, domain, title, skills, proof, deck, iconWrap, tagText }, idx) => (
          <Reveal key={domain} delay={idx * 90} className="h-full">
            <div className="pb-deck-card h-full" data-deck={deck}>
              <article className="pb-deck-inner h-full flex flex-col bg-white border border-[#121110]/12 rounded-[1.75rem] p-7 pb-shadow-card">
                <div className="flex items-center justify-between gap-4">
                  <div className={`h-11 w-11 rounded-2xl flex items-center justify-center ${iconWrap}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-[#f5f3ee] border border-[#121110]/10 px-3 py-1 pb-mono text-[10px] uppercase tracking-[0.12em] text-[#433f3a]">
                    Example profile
                  </span>
                </div>

                <p className={`mt-8 pb-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${tagText}`}>
                  {domain}
                </p>
                <h3 className="mt-2 pb-display-tight text-2xl sm:text-[1.7rem] text-[#121110]">
                  {title}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#f5f3ee] border border-[#121110]/8 px-3 py-1 pb-mono text-[11px] text-[#121110]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="mt-auto border-t border-[#121110]/10 pt-5 text-sm text-[#433f3a]">
                  {proof}
                </p>
              </article>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
