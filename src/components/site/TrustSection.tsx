import { Lock, Scale, Sparkles, FileSignature, Wallet, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const pillars = [
  {
    icon: Wallet,
    title: "Milestone-based payments",
    body: "Set milestones in the contract and review the work before signing off on a release. The platform's payment flow is described in the contract terms.",
    tag: "Milestones",
    iconWrap: "bg-[#ff5c16] text-[#121110]",
  },
  {
    icon: Sparkles,
    title: "AI-assisted startup assessment",
    body: "For startup submissions, AI reviews the brief and written submission for business factors. It does not inspect code, demos, or hardware, and is not a technical review.",
    tag: "AI-assisted",
    iconWrap: "bg-[#c7b4ff] text-[#121110]",
  },
  {
    icon: FileSignature,
    title: "Clear written agreements",
    body: "Review the confidentiality, ownership, and delivery terms in the agreement before signing. Make sure the scope reflects what both sides expect.",
    tag: "Agreements",
    iconWrap: "bg-[#cef4d4] text-[#121110]",
  },
  {
    icon: Scale,
    title: "A process for disagreements",
    body: "If there is a disagreement, refer to the signed terms and use the platform's dispute process to request review.",
    tag: "Dispute process",
    iconWrap: "bg-[#cbe6ff] text-[#121110]",
  },
  {
    icon: Lock,
    title: "Access controls",
    body: "Project, submission, and account access is governed by platform permissions. Only share information you intend to include in your project or submission.",
    tag: "Permissions",
    iconWrap: "bg-[#121110] text-[#c7b4ff]",
  },
  {
    icon: ShieldCheck,
    title: "A record of your work",
    body: "Keep project details, submissions, messages, and signed terms together as you review work and discuss an engagement.",
    tag: "Project history",
    iconWrap: "bg-[#ffe1d1] text-[#121110]",
  },
];

export const TrustSection = () => (
  <section id="trust" className="bg-[#ece8e0] py-20 sm:py-28 md:py-32 border-t border-[#121110]/10">
    <div className="container">
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 items-end">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center rounded-full bg-[#121110] text-white px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">
            Trust &amp; safety
          </span>
          <h2 className="pb-display-condensed text-[clamp(2.5rem,5.5vw,4.7rem)] text-[#121110]">
            Clear expectations for{" "}
            <span className="text-[#d94306]">both sides.</span>
          </h2>
        </div>
        <p className="lg:col-span-5 lg:col-start-8 text-[#433f3a] text-base sm:text-lg leading-relaxed">
          Technical hiring calls for a clear scope, reviewable submissions, and agreed
          responsibilities. Those basics matter whether the work is in Crypto/Web3, AI, or
          Robotics.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {pillars.map(({ icon: Icon, title, body, tag, iconWrap }, idx) => (
          <Reveal key={title} delay={idx * 65} className="h-full">
            <article className="pb-card-lift h-full rounded-[1.75rem] bg-white border border-[#121110]/10 p-7 sm:p-8 flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-8">
                <div className={`h-11 w-11 rounded-2xl flex items-center justify-center ${iconWrap}`}>
                  <Icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                </div>
                <span className="pb-mono text-[10px] uppercase tracking-[0.12em] text-[#433f3a] bg-[#f5f3ee] border border-[#121110]/10 rounded-full px-3 py-1">
                  {tag}
                </span>
              </div>
              <h3 className="pb-display-tight text-2xl text-[#121110] mb-3">{title}</h3>
              <p className="text-[15px] text-[#433f3a] leading-relaxed">{body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
