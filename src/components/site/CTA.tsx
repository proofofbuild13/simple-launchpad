import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";

export const CTA = () => (
  <section className="bg-[#f5f3ee] py-16 sm:py-24 md:py-28">
    <div className="container">
      <Reveal variant="scale">
        <div className="pb-on-dark relative overflow-hidden rounded-[2.5rem] bg-[#160b29] text-[#f9f8f5] p-8 sm:p-14 md:p-20 border border-white/10 pb-shadow-dark">
          {/* Diagonal orange & lavender geometric backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-[460px] rounded-[3.5rem] bg-[#ff5c16] -rotate-12 opacity-95"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 -bottom-24 h-56 w-[380px] rounded-[3rem] bg-[#c7b4ff] -rotate-12 opacity-90"
          />

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-white/12 border border-white/20 text-white px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-6">
              Crypto &amp; Web3 · AI · Robotics
            </span>
            <h2 className="pb-display-condensed text-[clamp(2.8rem,7vw,5.8rem)] text-white">
              Start with a <br />
              <span className="text-[#ff7a3d]">real challenge.</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
              Connect with builders working in Crypto/Web3, AI, and Robotics. Free to post.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/register/startup"
                className="pb-pill-light inline-flex items-center justify-center gap-2 h-12 sm:h-14 px-7 text-base font-semibold"
              >
                <span>Post a challenge</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/register/builder"
                className="pb-pill-outline-light inline-flex items-center justify-center h-12 sm:h-14 px-7 text-base font-semibold"
              >
                Join as a builder
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
