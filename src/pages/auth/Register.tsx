import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Building2, CheckCircle2, Code2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { AuthShell } from "./AuthShell";

export default function Register() {
  const { user, role } = useAuth();
  const [sp] = useSearchParams();
  const redirect = sp.get("redirect");
  const registrationPath = (targetRole: "startup" | "builder") => {
    const redirectParam = redirect ? `?redirect=${encodeURIComponent(redirect)}` : "";
    return `/register/${targetRole}${redirectParam}`;
  };

  return (
    <AuthShell
      accent="split"
      mainClassName="container flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-center py-12 md:py-16"
    >
      <div className="mx-auto mb-10 sm:mb-12 max-w-2xl space-y-4 text-center">
        <div className="pb-auth-rise inline-flex items-center rounded-full bg-[#ffe1d1] border border-[#121110]/10 px-3.5 py-1 pb-auth-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#121110]">
          Get started
        </div>
        <h1
          className="pb-auth-rise pb-auth-display-condensed text-[#121110] text-[clamp(2.5rem,6vw,4.5rem)]"
          style={{ animationDelay: "60ms" }}
        >
          Choose your{" "}
          <span className="inline-block bg-[#ff5c16] text-[#121110] px-3 pb-1 pt-0.5 rounded-2xl -rotate-1">
            account
          </span>{" "}
          type
        </h1>
        <p
          className="pb-auth-rise text-base sm:text-lg text-[#433f3a] leading-relaxed"
          style={{ animationDelay: "120ms" }}
        >
          Pick the space that matches what you want to do on ProofBuild.
        </p>
        {user && !role && (
          <div className="inline-flex items-center gap-2 rounded-full border border-[#121110]/12 bg-[#cef4d4]/60 px-4 py-1.5 text-xs font-medium text-[#121110]">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>Signed in as {user.email} — pick your account type to finish setup.</span>
          </div>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <article
          className="pb-auth-card-in pb-auth-card-lift relative flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-[#121110]/12 bg-[#c7b4ff] p-8 sm:p-10 text-[#121110] pb-auth-shadow-card"
          style={{ animationDelay: "140ms" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-44 w-60 rounded-[2.5rem] bg-white/45 -rotate-12"
          />

          <div className="relative z-10 flex h-full flex-col">
            <div className="mb-6 flex items-center justify-between gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#121110] text-[#c7b4ff]">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-full bg-[#121110] px-3 py-1 pb-auth-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                For founders
              </span>
            </div>

            <div className="space-y-2 mb-6">
              <h2 className="pb-auth-display-condensed text-4xl sm:text-[2.7rem] text-[#121110]">
                Startup
              </h2>
              <p className="text-[15px] font-medium text-[#121110]/85">
                For founders and teams looking for builders.
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#121110]/80 mb-8">
              Post a challenge, review submissions, and choose who to work with.
            </p>

            <div className="mt-auto">
              <Link
                to={registrationPath("startup")}
                className="pb-auth-pill-dark inline-flex h-12 sm:h-14 w-full items-center justify-center gap-2 px-6 text-base font-semibold"
              >
                <span>Continue as Startup</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        <article
          className="pb-auth-card-in pb-auth-card-lift pb-auth-on-dark relative flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-white/12 bg-[#160b29] p-8 sm:p-10 text-[#f9f8f5] pb-auth-shadow-dark"
          style={{ animationDelay: "200ms" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-44 w-60 rounded-[2.5rem] bg-[#ff5c16]/85 -rotate-12"
          />

          <div className="relative z-10 flex h-full flex-col">
            <div className="mb-6 flex items-center justify-between gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff5c16] text-[#121110]">
                <Code2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-full bg-[#c7b4ff] px-3 py-1 pb-auth-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#121110]">
                For builders
              </span>
            </div>

            <div className="space-y-2 mb-6">
              <h2 className="pb-auth-display-condensed text-4xl sm:text-[2.7rem] text-white">
                Builder
              </h2>
              <p className="text-[15px] font-medium text-white/85">
                For people who want to prove their skills through work.
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-white/75 mb-8">
              Find challenges, submit your work, and build a track record.
            </p>

            <div className="mt-auto">
              <Link
                to={registrationPath("builder")}
                className="pb-auth-pill-light inline-flex h-12 sm:h-14 w-full items-center justify-center gap-2 px-6 text-base font-semibold"
              >
                <span>Continue as Builder</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      </div>

      <p
        className="pb-auth-rise mt-10 text-center text-sm text-[#433f3a]"
        style={{ animationDelay: "260ms" }}
      >
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-[#121110] underline decoration-[#ff5c16] decoration-2 underline-offset-4 hover:text-[#d94306] transition-colors rounded-sm"
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
