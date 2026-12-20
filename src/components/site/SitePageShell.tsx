import type { ReactNode } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import "@/components/site/landing.css";

interface SitePageShellProps {
  children: ReactNode;
  className?: string;
}

export function SitePageShell({ children, className = "" }: SitePageShellProps) {
  return (
    <div className="pb-landing min-h-screen flex flex-col">
      <Nav />
      <main className={`flex-1 ${className}`}>{children}</main>
      <Footer />
    </div>
  );
}
