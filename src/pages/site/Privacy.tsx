import { Helmet } from "react-helmet-async";
import { AlertTriangle } from "lucide-react";
import { SitePageShell } from "@/components/site/SitePageShell";
import { siteConfig } from "@/config/siteConfig";

const sections = [
  {
    title: "1. Information we collect",
    body: "When you create a Startup or Builder account, we collect account credentials (email or connected OAuth provider details), profile information you choose to share (name, skills, links such as GitHub, LinkedIn, or portfolio), project briefs, submissions, messages, and contract records.",
  },
  {
    title: "2. How we use information",
    body: "We use your information to operate the platform, display public challenge briefs and opted-in profile details, facilitate messaging, manage milestone workflows and dispute review, send transactional notifications, and improve product reliability and security.",
  },
  {
    title: "3. Public vs. private data",
    body: "Information you include in public challenge listings or public profile fields may be visible to other visitors and users. Private account fields (such as phone numbers, private messages, and contract documents) are protected by role-based access controls.",
  },
  {
    title: "4. Third-party services",
    body: "The platform relies on authentication, database, hosting, and optional AI-assisted assessment infrastructure. Connected OAuth providers (such as GitHub) share only the profile fields authorized during sign-in.",
  },
  {
    title: "5. Retention and your choices",
    body: `You may update or request removal of your profile information by contacting ${siteConfig.contactEmail}. Certain transaction, contract, or audit records may be retained where required for legal compliance or dispute resolution.`,
  },
  {
    title: "6. Contact",
    body: `For privacy questions or data requests, email ${siteConfig.contactEmail}.`,
  },
];

export default function Privacy() {
  return (
    <SitePageShell>
      <Helmet>
        <title>Privacy Policy — {siteConfig.name}</title>
        <meta
          name="description"
          content="Privacy Policy draft for proof_of_Build explaining how account, profile, and project data is handled."
        />
        <link rel="canonical" href={`${siteConfig.url}/privacy`} />
      </Helmet>

      <div className="container max-w-4xl py-16 sm:py-24 space-y-10">
        <div className="space-y-4">
          <span className="inline-flex items-center rounded-full bg-[#ebe4ff] text-[#24124a] px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
            Privacy
          </span>
          <h1 className="pb-display-condensed text-[clamp(2.5rem,5.5vw,4.4rem)] text-[#121110]">
            Privacy Policy
          </h1>
          <div className="flex items-start gap-3 rounded-2xl border border-[#ff5c16]/40 bg-[#ffe1d1]/60 p-4 text-sm text-[#121110]">
            <AlertTriangle className="h-5 w-5 text-[#d94306] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Draft placeholder:</strong> This privacy notice is provided as an initial
              working draft and should be reviewed and finalized by qualified legal counsel before
              production launch.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-[1.75rem] border border-[#121110]/10 bg-white p-7 sm:p-8"
            >
              <h2 className="pb-display-tight text-2xl text-[#121110] mb-3">{section.title}</h2>
              <p className="text-[15px] text-[#433f3a] leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </SitePageShell>
  );
}
