import { useEffect, useState } from "react";
import { ArrowUpRight, Bot, Building2, Check, Code2, Cpu, FileCode2, Play, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const marqueeItems = [
  "Crypto & Web3",
  "AI",
  "Robotics",
  "Prototypes",
  "Repositories",
  "Demos",
  "Walkthroughs",
  "Milestone contracts",
  "Free to post",
];

export const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 640));
        rafId = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const orangeShift = scrollY * 0.08;
  const lavenderShift = scrollY * -0.06;

  return (
    <section className="relative overflow-hidden bg-[#f5f3ee]">
      {/* Architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 pb-diagonal-grid opacity-70"
        aria-hidden="true"
      />

      {/* Subtle corner accent kept clear of headline and CTAs */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="hidden sm:block absolute -left-24 -bottom-24 h-48 w-72 rounded-[2.5rem] bg-[#ff5c16]/14 -rotate-12"
        />
      </div>

      <div className="container relative z-10 pt-10 pb-16 sm:pt-14 sm:pb-24 md:pt-16 md:pb-28">
        {/* Eyebrow pill */}
        <div className="relative z-10 pb-hero-rise inline-flex items-center gap-2 rounded-full border border-[#121110]/14 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 pb-mono text-[11px] font-medium text-[#121110]">
          <Sparkles className="h-3.5 w-3.5 text-[#ff5c16] shrink-0" aria-hidden="true" />
          <span>Crypto &amp; Web3 · AI · Robotics — real challenges, reviewable work</span>
        </div>

        {/* Headline */}
        <h1
          className="relative z-10 pb-hero-rise pb-display-tight normal-case mt-6 text-[#121110] text-[clamp(2.25rem,5.2vw,4.5rem)] leading-[1.02] max-w-[18ch]"
          style={{ animationDelay: "70ms" }}
        >
          Connect with the builder who can{" "}
          <span className="inline-block bg-[#ff5c16] text-[#121110] px-2.5 sm:px-3.5 py-0.5 rounded-xl sm:rounded-2xl -rotate-1 shadow-[0_14px_30px_-14px_rgba(255,92,22,0.55)]">
            prove
          </span>{" "}
          the work.
        </h1>

        <div className="relative z-10 mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left column: copy + dual CTAs + domains */}
          <div className="relative z-20 lg:col-span-5">
            <p
              className="pb-hero-rise text-lg sm:text-xl text-[#433f3a] leading-relaxed max-w-xl"
              style={{ animationDelay: "140ms" }}
            >
              Post a real challenge in Crypto/Web3, AI, or Robotics. Review prototypes, repositories,
              demos, and walkthroughs from builders, then shortlist the people whose work best fits
              your brief.
            </p>

            <div
              className="pb-hero-rise mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "210ms" }}
            >
              <Link
                to="/register/startup"
                className="pb-pill-dark inline-flex items-center justify-center gap-2 h-12 sm:h-14 px-7 text-base font-semibold shadow-lg"
              >
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>I'm a Startup</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/register/builder"
                className="pb-pill-outline inline-flex items-center justify-center gap-2 h-12 sm:h-14 px-7 text-base font-semibold"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>I'm a Builder</span>
              </Link>
            </div>

            <div
              className="pb-hero-rise mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 pb-mono text-xs text-[#433f3a]"
              style={{ animationDelay: "280ms" }}
            >
              <div>
                <span className="text-[#121110] font-semibold">Crypto &amp; Web3</span> projects
              </div>
              <div className="hidden sm:block h-3 w-px bg-[#121110]/20" aria-hidden="true" />
              <div>
                <span className="text-[#121110] font-semibold">AI</span> projects
              </div>
              <div className="hidden sm:block h-3 w-px bg-[#121110]/20" aria-hidden="true" />
              <div>
                <span className="text-[#121110] font-semibold">Robotics</span> projects
              </div>
            </div>
          </div>

          {/* Right column: layered ProofBuild product mockups over diagonal geometry */}
          <div className="lg:col-span-7 relative z-10 min-h-[380px] sm:min-h-[430px] flex items-center justify-center lg:justify-end">
            {/* Scoped diagonal orange & lavender bands framed behind mockups */}
            <div
              className="pointer-events-none absolute -inset-x-4 -inset-y-6 sm:-inset-y-8 z-0 overflow-hidden rounded-[2.5rem] lg:overflow-visible"
              aria-hidden="true"
            >
              <div
                className="absolute right-[-6%] top-[4%] h-[280px] w-[96%] sm:h-[340px] sm:w-[92%] lg:right-[-20%] lg:top-[-2%] lg:h-[350px] lg:w-[96%] rounded-[3rem] bg-[#c7b4ff]/90"
                style={{
                  transform: `translate3d(0, ${lavenderShift}px, 0) rotate(-11deg)`,
                  transition: "transform 0.08s linear",
                }}
              />
              <div
                className="absolute left-[-4%] bottom-[6%] h-[210px] w-[92%] sm:h-[250px] sm:w-[88%] lg:left-auto lg:right-[-16%] lg:bottom-[-4%] lg:h-[270px] lg:w-[90%] rounded-[3rem] bg-[#ff5c16]"
                style={{
                  transform: `translate3d(0, ${orangeShift}px, 0) rotate(-11deg)`,
                  transition: "transform 0.08s linear",
                }}
              />
            </div>

            {/* Floating Example Submission Card (top-left behind primary) */}
            <div
              className="pb-hero-card-in hidden sm:block absolute left-0 lg:left-4 top-0 z-10 w-[235px]"
              style={{ animationDelay: "260ms" }}
            >
              <div className="pb-float-a rounded-2xl bg-[#ebe4ff] border border-[#121110]/12 p-4 pb-shadow-mockup">
                <div className="flex items-center justify-between mb-3">
                  <span className="pb-mono text-[9px] uppercase tracking-[0.14em] text-[#24124a] font-semibold">
                    Example profile
                  </span>
                  <Cpu className="h-4 w-4 text-[#24124a]" aria-hidden="true" />
                </div>
                <p className="font-bold text-sm text-[#121110] leading-snug">
                  Applied AI engineer
                </p>
                <p className="text-xs text-[#433f3a] mt-1">
                  LLM applications · Evaluation
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 pb-mono text-[9px] text-[#121110]">
                    <FileCode2 className="h-2.5 w-2.5" aria-hidden="true" /> Repo
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 pb-mono text-[9px] text-[#121110]">
                    <Play className="h-2.5 w-2.5" aria-hidden="true" /> Demo
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Layered Challenge Brief Card */}
            <div
              className="pb-hero-card-in relative z-20 w-full max-w-[390px] sm:mt-10 sm:mr-4"
              style={{ animationDelay: "180ms" }}
            >
              <div className="rounded-[2rem] bg-white border border-[#121110]/12 overflow-hidden pb-shadow-mockup">
                <div className="bg-[#121110] text-[#f9f8f5] px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5c16]" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#c7b4ff]" aria-hidden="true" />
                    <span className="pb-mono text-[10px] uppercase tracking-[0.14em] text-white/75 ml-1">
                      Example brief
                    </span>
                  </div>
                  <span className="pb-mono text-[10px] text-[#ff7a3d] uppercase tracking-wider">
                    Illustrative
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="rounded-full bg-[#ffe1d1] text-[#121110] px-3 py-1 pb-mono text-[10px] font-semibold uppercase tracking-wider">
                      Crypto &amp; Web3
                    </span>
                    <span className="pb-mono text-[10px] text-[#666059]">
                      Not a live listing
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold tracking-[-0.04em] leading-[1.08] text-[#121110]">
                    Prototype a smart-wallet onboarding flow
                  </h2>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#433f3a]">
                    <li className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#cef4d4] text-[#121110]">
                        <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      Wallet connection flow
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#cef4d4] text-[#121110]">
                        <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      Transaction UX walkthrough
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#cef4d4] text-[#121110]">
                        <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      Repository &amp; testnet demo
                    </li>
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#121110]/10 flex items-center justify-between gap-2">
                    <span className="pb-mono text-[11px] font-semibold text-[#121110]">
                      Free to post
                    </span>
                    <span className="rounded-full bg-[#121110] text-white px-3 py-1 pb-mono text-[10px] uppercase tracking-wider">
                      Compare evidence
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Bottom-Right Review Status Card */}
            <div
              className="pb-hero-card-in hidden sm:block absolute right-0 -bottom-2 z-30 w-[240px]"
              style={{ animationDelay: "360ms" }}
            >
              <div className="pb-float-b rounded-2xl bg-[#160b29] text-[#f9f8f5] p-4 pb-shadow-dark border border-white/12">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="pb-mono text-[9px] uppercase tracking-[0.14em] text-[#c7b4ff]">
                    Review checklist
                  </span>
                  <span className="rounded-full bg-[#ff5c16] text-[#121110] px-2 py-0.5 pb-mono text-[9px] font-semibold">
                    15% fee
                  </span>
                </div>
                <div className="space-y-1.5 text-xs text-white/85">
                  <div className="flex items-center justify-between">
                    <span>Submission reviewed</span>
                    <Check className="h-3.5 w-3.5 text-[#cef4d4]" aria-hidden="true" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Milestone terms set</span>
                    <Check className="h-3.5 w-3.5 text-[#cef4d4]" aria-hidden="true" />
                  </div>
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/12 pb-mono text-[10px] text-white/60">
                  Per milestone release
                </div>
              </div>
            </div>

            {/* Floating Robotics Domain Pill */}
            <div
              className="pb-hero-card-in hidden md:flex items-center gap-2 absolute left-8 bottom-4 z-30 rounded-full bg-[#cef4d4] border border-[#121110]/12 px-3.5 py-2 pb-shadow-card pb-float-c"
              style={{ animationDelay: "420ms" }}
            >
              <Bot className="h-4 w-4 text-[#121110]" aria-hidden="true" />
              <span className="pb-mono text-[10px] font-semibold uppercase tracking-wider text-[#121110]">
                Robotics · ROS 2 · Vision
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ProofBuild workflow marquee strip */}
      <div
        className="pb-marquee-wrap relative bg-[#121110] text-[#f5f3ee] py-4 border-y border-[#121110] overflow-hidden"
        aria-label="Core domains and workflow highlights"
      >
        <div className="pb-marquee-track items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="pb-display-condensed text-lg sm:text-xl tracking-[-0.02em] text-white">
                {item}
              </span>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  idx % 3 === 0
                    ? "bg-[#ff5c16]"
                    : idx % 3 === 1
                    ? "bg-[#c7b4ff]"
                    : "bg-[#cef4d4]"
                }`}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
