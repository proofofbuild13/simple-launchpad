import { Helmet } from "react-helmet-async";
import { FileCheck2, Lock, ShieldCheck, AlertCircle } from "lucide-react";
import { SitePageShell } from "@/components/site/SitePageShell";
import { siteConfig } from "@/config/siteConfig";

const controls = [
  {
    icon: Lock,
    title: "Role-based access controls",
    body: "Startup, Builder, and Admin workspaces are enforced with database Row-Level Security (RLS) policies so private messages, contracts, phone numbers, and admin tools are restricted to authorized accounts.",
    iconWrap: "bg-[#ff5c16] text-[#121110]",
  },
  {
    icon: ShieldCheck,
    title: "Authenticated mutations",
    body: "Public browsing on /browse, /marketplace, and /leaderboard is read-only. Interactive actions such as saving, messaging, submitting work, and managing milestones require authentication.",
    iconWrap: "bg-[#c7b4ff] text-[#121110]",
  },
  {
    icon: FileCheck2,
    title: "Auditability & dispute trail",
    body: "Contract signatures, milestone releases, commission invoices, and dispute reviews maintain structured records inside the platform.",
    iconWrap: "bg-[#cef4d4] text-[#121110]",
  },
  {
    icon: AlertCircle,
    title: "AI assessment boundaries",
    body: "AI-assisted startup assessments evaluate written briefs and submission notes for business factors only. They do not execute code, inspect hardware, or act as a security audit.",
    iconWrap: "bg-[#cbe6ff] text-[#121110]",
  },
];

export default function Security() {
  return (
    <SitePageShell>
      <Helmet>
        <title>Security — {siteConfig.name}</title>
        <meta
          name="description"
          content="Security practices, access controls, and vulnerability reporting for proof_of_Build."
        />
        <link rel="canonical" href={`${siteConfig.url}/security`} />
      </Helmet>

      <div className="container max-w-5xl py-16 sm:py-24 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-[#cef4d4] text-[#121110] px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
            Security
          </span>
          <h1 className="pb-display-condensed text-[clamp(2.5rem,5.5vw,4.4rem)] text-[#121110]">
            Security &amp; trust basics.
          </h1>
          <p className="text-lg text-[#433f3a] leading-relaxed">
            How {siteConfig.name} protects account access, project records, and submission data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {controls.map(({ icon: Icon, title, body, iconWrap }) => (
            <article
              key={title}
              className="rounded-[2rem] border border-[#121110]/10 bg-white p-7 sm:p-8"
            >
              <div className={`h-11 w-11 rounded-2xl flex items-center justify-center mb-6 ${iconWrap}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="pb-display-tight text-2xl text-[#121110] mb-3">{title}</h2>
              <p className="text-[15px] text-[#433f3a] leading-relaxed">{body}</p>
            </article>
          ))}
        </div>

        <section className="rounded-[2rem] border border-[#121110]/12 bg-[#160b29] text-white p-8 sm:p-10 pb-on-dark">
          <h2 className="pb-display-tight text-2xl sm:text-3xl mb-3">Report a security issue</h2>
          <p className="text-white/75 text-[15px] leading-relaxed max-w-2xl">
            If you discover a potential security vulnerability, please disclose it privately to{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-semibold text-[#ff7a3d] underline underline-offset-4"
            >
              {siteConfig.contactEmail}
            </a>{" "}
            with steps to reproduce so we can investigate promptly.
          </p>
        </section>
      </div>
    </SitePageShell>
  );
}
