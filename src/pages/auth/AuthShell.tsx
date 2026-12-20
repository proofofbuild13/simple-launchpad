import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import "./auth.css";

interface AuthShellProps {
  children: ReactNode;
  accent?: "orange" | "lavender" | "split";
  mainClassName?: string;
}

export function AuthShell({
  children,
  accent = "split",
  mainClassName = "",
}: AuthShellProps) {
  return (
    <div className="pb-auth flex flex-col">
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 pb-auth-grid opacity-70"
      />

      {/* Editorial diagonal geometric backdrop accents matching the landing hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {(accent === "split" || accent === "lavender") && (
          <div className="absolute -right-[16%] top-[10%] h-[320px] w-[58%] sm:h-[420px] sm:w-[46%] rounded-[3rem] sm:rounded-[3.5rem] bg-[#c7b4ff] opacity-55 -rotate-[13deg]" />
        )}
        {(accent === "split" || accent === "orange") && (
          <div className="absolute -right-[12%] top-[38%] h-[260px] w-[50%] sm:h-[340px] sm:w-[40%] rounded-[3rem] sm:rounded-[3.5rem] bg-[#ff5c16] opacity-25 -rotate-[13deg]" />
        )}
        <div className="hidden sm:block absolute -left-[10%] bottom-[-8%] h-56 w-80 rounded-[2.5rem] bg-[#ff5c16]/12 -rotate-12" />
        <div className="hidden md:block absolute -left-[6%] top-[22%] h-36 w-52 rounded-[2rem] bg-[#c7b4ff]/28 -rotate-12" />
      </div>

      {/* Editorial header mirroring landing Nav */}
      <header className="sticky top-0 z-40 bg-[#f5f3ee]/88 backdrop-blur-md border-b border-[#121110]/10">
        <div className="container flex h-[4.5rem] sm:h-20 max-w-6xl items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 min-w-0 group rounded-full"
          >
            <img
              src="/logo.png"
              alt=""
              className="h-8 w-8 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-bold tracking-[-0.045em] text-lg sm:text-xl text-[#121110]">
              proof_of_Build
            </span>
          </Link>

          <Link
            to="/"
            className="pb-auth-pill-outline inline-flex items-center gap-2 h-9 sm:h-10 px-4 text-xs sm:text-sm font-semibold shrink-0"
          >
            <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </div>
      </header>

      <main className={`relative z-10 flex-1 ${mainClassName}`}>{children}</main>
    </div>
  );
}

