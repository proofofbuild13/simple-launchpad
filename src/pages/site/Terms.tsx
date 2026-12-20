import { Helmet } from "react-helmet-async";
import { AlertTriangle } from "lucide-react";
import { SitePageShell } from "@/components/site/SitePageShell";
import { siteConfig } from "@/config/siteConfig";

const sections = [
  {
    title: "1. Accounts and eligibility",
    badge: "General",
    body: "You must provide accurate information when creating a Startup or Builder account and safeguard your login credentials. You are responsible for activity conducted through your account.",
  },
  {
    title: "2. Builder IP ownership (Draft — pending legal review)",
    badge: "Builder IP",
    body: "Unless and until a Startup and Builder execute a paid milestone contract covering specific deliverables, all intellectual property rights in a Builder's pre-existing work, repositories, hackathon projects, demos, prototypes, and challenge submissions remain solely with the Builder. Reviewing a submission does not grant a Startup ownership, assignment, or commercial license to use the submitted work beyond good-faith evaluation for the challenge.",
  },
  {
    title: "3. Non-Disclosure & Confidentiality (Draft — pending legal review)",
    badge: "NDA",
    body: "Project briefs marked confidential, private technical specifications, and non-public materials exchanged through platform contracts may be subject to mutual confidentiality obligations included in the signed contract agreement. Before sharing sensitive proprietary information in public challenges, Startups should redact secrets and avoid posting regulated or confidential third-party data.",
  },
  {
    title: "4. Milestone Escrow & Payments (Draft — pending legal review)",
    badge: "Escrow",
    body: "When a Startup and Builder enter a milestone contract, scope, deliverables, amounts, and release conditions are recorded in the agreement. Startups agree to fund milestones according to contract terms, and releases are approved upon review of submitted deliverables. Builders pay 0% platform commission on milestones. Startups are invoiced a 15% platform commission per milestone release (and a separate one-time 8.33% placement fee if a Builder accepts a full-time offer). Disagreements follow the platform's documented dispute review process.",
  },
  {
    title: "5. Acceptable use",
    badge: "Conduct",
    body: "Do not submit malicious code, plagiarized work, unlawful content, or misleading project briefs. We may suspend accounts or remove content that violates these terms or endangers users.",
  },
  {
    title: "6. Contact and updates",
    badge: "Contact",
    body: `These draft terms may be updated prior to and after launch. Questions about these terms can be directed to ${siteConfig.contactEmail}.`,
  },
];

export default function Terms() {
  return (
    <SitePageShell>
      <Helmet>
        <title>Terms of Service — {siteConfig.name}</title>
        <meta
          name="description"
          content="Draft Terms of Service for proof_of_Build covering NDA, milestone escrow, and builder IP ownership."
        />
        <link rel="canonical" href={`${siteConfig.url}/terms`} />
      </Helmet>

      <div className="container max-w-4xl py-16 sm:py-24 space-y-10">
        <div className="space-y-4">
          <span className="inline-flex items-center rounded-full bg-[#ff5c16] text-[#121110] px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
            Terms
          </span>
          <h1 className="pb-display-condensed text-[clamp(2.5rem,5.5vw,4.4rem)] text-[#121110]">
            Terms of Service
          </h1>
          <div className="flex items-start gap-3 rounded-2xl border border-[#ff5c16]/50 bg-[#ffe1d1] p-4 text-sm text-[#121110]">
            <AlertTriangle className="h-5 w-5 text-[#d94306] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Draft for legal review before launch:</strong> The sections below—including
              NDA, milestone escrow, and builder IP ownership—are structured draft placeholders and
              must be reviewed and approved by qualified legal counsel before production launch.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-[1.75rem] border border-[#121110]/10 bg-white p-7 sm:p-8"
            >
              <span className="inline-flex items-center rounded-full bg-[#f5f3ee] border border-[#121110]/10 px-3 py-0.5 pb-mono text-[10px] uppercase tracking-[0.12em] text-[#433f3a] mb-3">
                {section.badge}
              </span>
              <h2 className="pb-display-tight text-2xl text-[#121110] mb-3">{section.title}</h2>
              <p className="text-[15px] text-[#433f3a] leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </SitePageShell>
  );
}
