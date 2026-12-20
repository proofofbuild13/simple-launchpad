import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { getVisibleSocialLinks, siteConfig } from "@/config/siteConfig";

const product = [
  { label: "Browse projects", to: "/browse" },
  { label: "Post a project", to: "/register/startup" },
  { label: "Marketplace", to: "/marketplace" },
  { label: "Leaderboard", to: "/leaderboard" },
];

// Blog and Careers are intentionally omitted until those pages launch.
const company = [
  { label: "About", to: "/about" },
  { label: "Contact", to: `mailto:${siteConfig.contactEmail}` },
];

const legal = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Security", to: "/security" },
];

const Col = ({ title, items }: { title: string; items: { label: string; to: string }[] }) => (
  <div>
    <div className="pb-mono text-[11px] uppercase tracking-[0.14em] text-[#c7b4ff] mb-4">
      {title}
    </div>
    <ul className="space-y-2.5 text-sm">
      {items.map((i) =>
        i.to.startsWith("/") ? (
          <li key={i.label}>
            <Link to={i.to} className="text-white/75 hover:text-white transition-colors">
              {i.label}
            </Link>
          </li>
        ) : (
          <li key={i.label}>
            <a href={i.to} className="text-white/75 hover:text-white transition-colors">
              {i.label}
            </a>
          </li>
        )
      )}
    </ul>
  </div>
);

export const Footer = () => {
  const socialLinks = getVisibleSocialLinks();

  return (
    <footer className="pb-on-dark bg-[#121110] text-[#f5f3ee] border-t border-white/10">
      <div className="container py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f3ee] p-1.5 transition-transform group-hover:scale-105">
              <img src="/logo.png" alt={siteConfig.name} className="h-full w-full object-contain" />
            </span>
            <span className="font-bold tracking-[-0.045em] text-xl text-white">
              {siteConfig.name}
            </span>
          </Link>
          <p className="text-sm text-white/70 max-w-xs leading-relaxed">
            Execution-based hiring for Crypto/Web3, AI, and Robotics. Founders post real challenges;
            builders share prototypes and supporting work.
          </p>
          {socialLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs pb-mono text-white/60">
              {socialLinks.map((social, idx) => (
                <span key={social.label} className="inline-flex items-center gap-3">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ff7a3d] transition-colors"
                  >
                    {social.label}
                  </a>
                </span>
              ))}
            </div>
          )}
        </div>
        <Col title="Product" items={product} />
        <Col title="Company" items={company} />
        <Col title="Legal" items={legal} />
      </div>
      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col md:flex-row gap-3 items-start md:items-center justify-between text-xs pb-mono text-white/60">
          <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <Link
            to="/admin/login"
            className="hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};
