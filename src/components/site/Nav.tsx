import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const sectionLinks = [
  { label: "How it works", href: "#how" },
  { label: "Projects", href: "#projects" },
  { label: "Builders", href: "#builders" },
  { label: "Pricing", href: "#pricing" },
];

const menuSectionLinks = [
  { label: "How it works", href: "#how" },
  { label: "Example challenges", href: "#projects" },
  { label: "Builders", href: "#builders" },
  { label: "Pricing", href: "#pricing" },
  { label: "Trust & safety", href: "#trust" },
  { label: "FAQ", href: "#faq" },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const resolveAnchor = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 pb-nav-transition ${
          scrolled ? "pt-3 px-3 sm:px-6" : "pt-0 px-0"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex items-center justify-between pb-nav-transition ${
            scrolled
              ? "max-w-5xl h-14 px-3 sm:px-4 rounded-full bg-white/90 backdrop-blur-xl border border-[#121110]/12 shadow-[0_18px_45px_-18px_rgba(18,17,16,0.28)]"
              : "container h-20 rounded-none bg-[#f5f3ee]/85 backdrop-blur-md border-b border-[#121110]/8"
          }`}
        >
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 shrink-0 min-w-0 group"
          >
            <img
              src="/logo.png"
              alt="proof_of_Build"
              className={`object-contain shrink-0 transition-all duration-500 group-hover:scale-105 ${
                scrolled ? "h-7 w-7" : "h-8 w-8"
              }`}
            />
            <span
              className={`font-bold tracking-[-0.045em] text-[#121110] transition-all duration-500 ${
                scrolled ? "text-base" : "text-xl"
              }`}
            >
              proof_of_Build
            </span>
          </Link>

          <div
            className={`hidden lg:flex items-center transition-all duration-300 ${
              scrolled ? "gap-6 text-[13px]" : "gap-8 text-sm"
            } font-medium text-[#433f3a]`}
          >
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={resolveAnchor(link.href)}
                className="relative py-1 hover:text-[#121110] transition-colors after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#ff5c16] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/login"
              className="hidden md:inline-flex items-center px-3 py-2 text-sm font-medium text-[#121110] hover:text-[#d94306] transition-colors rounded-full"
            >
              Sign in
            </Link>
            <Link
              to="/register/startup"
              className={`pb-pill-dark inline-flex items-center gap-1.5 font-semibold shrink-0 ${
                scrolled ? "h-9 px-4 text-xs sm:text-[13px]" : "h-10 px-4 sm:px-5 text-xs sm:text-sm"
              }`}
            >
              <span>Startup</span>
              <ArrowUpRight className="h-3.5 w-3.5 hidden sm:inline" aria-hidden="true" />
            </Link>
            <Link
              to="/register/builder"
              className={`pb-pill-outline hidden sm:inline-flex items-center font-semibold shrink-0 ${
                scrolled ? "h-9 px-4 text-xs sm:text-[13px]" : "h-10 px-4 text-xs sm:text-sm"
              }`}
            >
              Builder
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="pb-nav-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`inline-flex items-center justify-center rounded-full border border-[#121110]/15 bg-white text-[#121110] hover:border-[#121110] hover:bg-[#ebe4ff] transition-colors shrink-0 ${
                scrolled ? "h-9 w-9" : "h-10 w-10"
              }`}
            >
              {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Accessible full-width editorial menu overlay */}
      {menuOpen && (
        <div
          id="pb-nav-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-40 bg-[#121110]/45 backdrop-blur-sm flex items-start justify-center pt-20 px-4 pb-6 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="w-full max-w-4xl rounded-[2rem] bg-[#f5f3ee] border border-[#121110]/12 p-6 sm:p-10 shadow-2xl pb-hero-card-in">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-7">
                <div className="pb-mono text-[11px] uppercase tracking-[0.14em] text-[#666059] mb-4">
                  Navigate
                </div>
                <ul className="space-y-1">
                  {menuSectionLinks.map((item) => (
                    <li key={item.href}>
                      <a
                        href={resolveAnchor(item.href)}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between py-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.04em] text-[#121110] hover:text-[#d94306] transition-colors border-b border-[#121110]/8"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          className="h-5 w-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5 flex flex-col justify-between gap-6">
                <div className="rounded-3xl bg-[#160b29] text-[#f9f8f5] p-6 pb-on-dark">
                  <div className="pb-mono text-[10px] uppercase tracking-[0.16em] text-[#c7b4ff] mb-3">
                    Get started
                  </div>
                  <p className="text-sm text-white/75 leading-relaxed mb-5">
                    Post a real challenge or share prototypes, repositories, and walkthroughs.
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <Link
                      to="/register/startup"
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center justify-center gap-2 h-11 rounded-full bg-[#ff5c16] text-[#121110] font-semibold text-sm hover:bg-[#ff7a3d] transition-colors"
                    >
                      I'm a Startup
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/register/builder"
                      onClick={() => setMenuOpen(false)}
                      className="pb-pill-outline-light inline-flex items-center justify-center h-11 font-semibold text-sm"
                    >
                      I'm a Builder
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center justify-center h-10 rounded-full text-sm font-medium text-white/80 hover:text-white transition-colors"
                    >
                      Sign in
                    </Link>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 text-xs pb-mono">
                  <Link
                    to="/browse"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full bg-white border border-[#121110]/12 px-3.5 py-2 text-[#121110] hover:border-[#121110] transition-colors"
                  >
                    Browse projects
                  </Link>
                  <Link
                    to="/marketplace"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full bg-white border border-[#121110]/12 px-3.5 py-2 text-[#121110] hover:border-[#121110] transition-colors"
                  >
                    Marketplace
                  </Link>
                  <Link
                    to="/leaderboard"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full bg-white border border-[#121110]/12 px-3.5 py-2 text-[#121110] hover:border-[#121110] transition-colors"
                  >
                    Leaderboard
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
