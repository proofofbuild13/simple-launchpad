import { Button } from "@/components/ui/button";
import { ArrowUpRight, Building2, Code2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
    <div className="absolute inset-0 bg-gradient-hero" />
    <div className="container relative pt-24 pb-32 md:pt-36 md:pb-44">
      <div className="max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-mono text-muted-foreground animate-fade-up">
          <Sparkles className="h-3 w-3 text-signal" />
          <span>Crypto & Web3 · AI · Robotics — real challenges, reviewable work</span>
        </div>
        <h1 className="mt-6 font-display text-6xl md:text-8xl leading-[0.95] text-balance animate-fade-up" style={{ animationDelay: '60ms' }}>
          Connect with the builder who can <em className="text-signal not-italic font-light italic">prove the work.</em>
        </h1>
        <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground text-balance animate-fade-up" style={{ animationDelay: '120ms' }}>
          Post a real challenge in Crypto/Web3, AI, or Robotics. Review prototypes, repositories, demos, and
          walkthroughs from builders, then shortlist the people whose work best fits your brief.
        </p>
        <div className="mt-10 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '180ms' }}>
          <Button asChild size="lg" className="bg-ink text-ink-foreground hover:bg-ink/90 h-12 px-6 text-base shadow-card">
            <Link to="/register/startup">
              <Building2 className="mr-2 h-4 w-4" />
              I'm a Startup
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base border-foreground/20 hover:bg-secondary">
            <Link to="/register/builder">
              <Code2 className="mr-2 h-4 w-4" />
              I'm a Builder
            </Link>
          </Button>
        </div>
        <div className="mt-12 flex items-center gap-6 text-xs font-mono text-muted-foreground animate-fade-up" style={{ animationDelay: '240ms' }}>
          <div><span className="text-foreground font-semibold">Crypto & Web3</span> projects</div>
          <div className="h-3 w-px bg-border" />
          <div><span className="text-foreground font-semibold">AI</span> projects</div>
          <div className="h-3 w-px bg-border" />
          <div><span className="text-foreground font-semibold">Robotics</span> projects</div>
        </div>
      </div>
    </div>
  </section>
);
