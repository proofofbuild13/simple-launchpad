import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowUpRight, Bot, Blocks, Cpu, ShieldCheck } from "lucide-react";
import { SitePageShell } from "@/components/site/SitePageShell";
import { siteConfig } from "@/config/siteConfig";

const focusAreas = [
  {
    icon: Blocks,
    title: "Crypto & Web3",
    body: "Smart contracts, wallet UX, protocol tooling, and infrastructure built on EVM, Solana, and Move ecosystems.",
    bg: "bg-[#ffe1d1]",
  },
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    body: "Applied agents, retrieval systems, evaluation pipelines, and reliable product integrations.",
    bg: "bg-[#ebe4ff]",
  },
  {
    icon: Bot,
    title: "Robotics & Autonomous Systems",
    body: "Perception, telemetry dashboards, ROS 2 software, embedded control, and operator tooling.",
    bg: "bg-[#cef4d4]",
  },
];

export default function About() {
  return (
    <SitePageShell>
      <Helmet>
        <title>About — {siteConfig.name}</title>
        <meta
          name="description"
          content="About proof_of_Build — execution-based hiring for Crypto/Web3, AI, and Robotics teams and builders."
        />
        <link rel="canonical" href={`${siteConfig.url}/about`} />
      </Helmet>

      <div className="container max-w-5xl py-16 sm:py-24 space-y-14">
        <div className="space-y-5 max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-[#121110] text-white px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
            About
          </span>
          <h1 className="pb-display-condensed text-[clamp(2.6rem,6vw,4.8rem)] text-[#121110]">
            Hire on{" "}
            <span className="inline-block bg-[#ff5c16] text-[#121110] px-3 pb-1 rounded-2xl -rotate-1">
              proof
            </span>
            , not just resumes.
          </h1>
          <p className="text-lg text-[#433f3a] leading-relaxed">
            {siteConfig.name} helps founders in Crypto/Web3, AI, and Robotics evaluate builders
            through real challenges, prototypes, repositories, demos, and walkthroughs. Instead of
            guessing from keyword lists, both sides start from reviewable technical work and clear
            milestone terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {focusAreas.map(({ icon: Icon, title, body, bg }) => (
            <article
              key={title}
              className={`rounded-[2rem] border border-[#121110]/10 p-7 ${bg}`}
            >
              <div className="h-11 w-11 rounded-2xl bg-[#121110] text-white flex items-center justify-center mb-6">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="pb-display-tight text-2xl text-[#121110] mb-2">{title}</h2>
              <p className="text-sm text-[#433f3a] leading-relaxed">{body}</p>
            </article>
          ))}
        </div>

        <section className="rounded-[2rem] border border-[#121110]/12 bg-white p-8 sm:p-10 space-y-4">
          <div className="flex items-center gap-2 text-[#121110] font-semibold">
            <ShieldCheck className="h-5 w-5 text-[#ff5c16]" aria-hidden="true" />
            <span>How we keep the marketplace fair</span>
          </div>
          <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#433f3a] leading-relaxed list-disc pl-5">
            <li>Posting challenges and reviewing submissions is free for startups.</li>
            <li>Builders pay 0% platform fees and keep the full agreed milestone amount.</li>
            <li>
              Submissions stay tied to clear written expectations — IP remains with the builder
              unless a paid milestone contract is signed.
            </li>
            <li>
              Questions or partnerships? Reach us at{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-semibold text-[#121110] underline decoration-[#ff5c16] decoration-2 underline-offset-4"
              >
                {siteConfig.contactEmail}
              </a>
              .
            </li>
          </ul>
          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              to="/browse"
              className="pb-pill-dark inline-flex items-center gap-2 h-11 px-6 text-sm font-semibold"
            >
              <span>Browse challenges</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/register/builder"
              className="pb-pill-outline inline-flex items-center h-11 px-6 text-sm font-semibold"
            >
              Join as a Builder
            </Link>
          </div>
        </section>
      </div>
    </SitePageShell>
  );
}
