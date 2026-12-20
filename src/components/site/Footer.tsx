import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const product = [
  { label: "Browse projects", to: "/browse" },
  { label: "Post a project", to: "/register/startup" },
  { label: "Marketplace", to: "/marketplace" },
  { label: "Leaderboard", to: "/leaderboard" },
];

const company = [
  { label: "About", to: "#" },
  { label: "Blog", to: "#" },
  { label: "Contact", to: "mailto:hello@proofbuild.in" },
  { label: "Careers", to: "#" },
];

const legal = [
  { label: "Privacy", to: "#" },
  { label: "Terms", to: "#" },
  { label: "Security", to: "#" },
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

export const Footer = () => (
  <footer className="pb-on-dark bg-[#121110] text-[#f5f3ee] border-t border-white/10">
    <div className="container py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
      <div className="col-span-2">
        <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f3ee] p-1.5 transition-transform group-hover:scale-105">
            <img src="/logo.png" alt="proof_of_Build" className="h-full w-full object-contain" />
          </span>
          <span className="font-bold tracking-[-0.045em] text-xl text-white">
            proof_of_Build
          </span>
        </Link>
        <p className="text-sm text-white/70 max-w-xs leading-relaxed">
          Execution-based hiring for Crypto/Web3, AI, and Robotics. Founders post real challenges;
          builders share prototypes and supporting work.
        </p>
        <div className="mt-6 flex gap-3 text-xs pb-mono text-white/60">
          <a href="#" className="hover:text-[#ff7a3d] transition-colors">Twitter</a>
          <span aria-hidden="true">·</span>
          <a href="#" className="hover:text-[#ff7a3d] transition-colors">GitHub</a>
          <span aria-hidden="true">·</span>
          <a href="#" className="hover:text-[#ff7a3d] transition-colors">LinkedIn</a>
        </div>
      </div>
      <Col title="Product" items={product} />
      <Col title="Company" items={company} />
      <Col title="Legal" items={legal} />
    </div>
    <div className="border-t border-white/10">
      <div className="container py-6 flex flex-col md:flex-row gap-3 items-start md:items-center justify-between text-xs pb-mono text-white/60">
        <span>© {new Date().getFullYear()} proof_of_Build. All rights reserved.</span>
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
