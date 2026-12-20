import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Check, Code2, Loader2, ShieldCheck } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AuthShell } from "./AuthShell";
import { OAuthButtons } from "./OAuthButtons";

const coreDomains = [
  "Crypto / Web3",
  "AI / Machine Learning",
  "Robotics / Autonomous Systems",
];

const generalDomains = [
  "Full-stack Development",
  "Backend Development",
  "Frontend Development",
  "Mobile Development",
  "Data Science & Engineering",
  "Data/Business Analyst",
  "DevOps & Cloud",
  "UI/UX Design",
  "Other",
];

const builderPromises = [
  "Your IP stays yours unless you sign a paid milestone contract.",
  "Existing repos, demos, and hackathon projects count—you don't always have to build from scratch.",
  "0% platform fee for builders—you keep the full milestone amount.",
];

export default function RegisterBuilder() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    skills: "",
    github: "",
    portfolio: "",
    linkedin: "",
    experience_level: "",
    domain: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const requestedRedirect = sp.get("redirect");
  const redirect = requestedRedirect && requestedRedirect.startsWith("/") && !requestedRedirect.startsWith("//")
    ? requestedRedirect
    : "/collective";
  const redirectQuery = requestedRedirect ? `?redirect=${encodeURIComponent(requestedRedirect)}` : "";
  const signInHref = `/login?role=builder${requestedRedirect ? `&redirect=${encodeURIComponent(requestedRedirect)}` : ""}`;
  const startupSignupHref = `/register/startup${redirectQuery}`;

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      toast.error("Please agree to the Terms of Service and Privacy Policy to continue.");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}${redirect}`,
        data: { full_name: form.full_name },
      },
    });
    if (error || !data.user) {
      setLoading(false);
      toast.error(error?.message ?? "Signup failed");
      return;
    }
    const uid = data.user.id;
    await supabase.from("user_roles").insert({ user_id: uid, role: "builder" });
    await supabase.from("builder_profiles").insert({
      id: uid,
      full_name: form.full_name,
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      github: form.github || null,
      portfolio: form.portfolio || null,
      linkedin: form.linkedin || null,
      experience_level: form.experience_level || null,
      domain: form.domain || null,
    });
    setLoading(false);
    toast.success("Builder profile created");
    navigate(redirect);
  };

  return (
    <AuthShell
      accent="orange"
      mainClassName="container grid max-w-6xl items-start gap-10 py-10 sm:py-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12"
    >
      <section className="space-y-6 lg:sticky lg:top-28">
        <div className="pb-auth-rise inline-flex items-center gap-2 rounded-full border border-[#121110]/14 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 pb-auth-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#121110]">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#160b29] text-[#f9f8f5]">
            <Code2 className="h-3 w-3" aria-hidden="true" />
          </span>
          <span>Builder account</span>
        </div>

        <h1
          className="pb-auth-rise pb-auth-display-condensed text-[#121110] text-[clamp(2.5rem,5.4vw,4.35rem)]"
          style={{ animationDelay: "60ms" }}
        >
          Let your{" "}
          <span className="inline-block bg-[#c7b4ff] text-[#121110] px-2.5 sm:px-3.5 pb-1 pt-0.5 rounded-2xl -rotate-1">
            work
          </span>{" "}
          open the next door.
        </h1>

        <p
          className="pb-auth-rise max-w-lg text-base sm:text-lg leading-relaxed text-[#433f3a]"
          style={{ animationDelay: "120ms" }}
        >
          Find real challenges across Crypto/Web3, AI, and Robotics. Share what you can build and grow from verified work.
        </p>

        <ul
          className="pb-auth-rise space-y-2.5 text-sm font-medium text-[#121110]"
          style={{ animationDelay: "160ms" }}
        >
          <li className="flex items-center gap-2.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#cef4d4] text-[#121110]">
              <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
            </span>
            <span>Showcase repositories, demos, and walkthroughs</span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#cef4d4] text-[#121110]">
              <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
            </span>
            <span>Receive the full milestone amount</span>
          </li>
        </ul>

        <div
          className="pb-auth-rise space-y-2 border-t border-[#121110]/12 pt-5 text-sm text-[#433f3a]"
          style={{ animationDelay: "200ms" }}
        >
          <p>
            Already have a Builder account?{" "}
            <Link
              to={signInHref}
              className="font-semibold text-[#121110] underline decoration-[#ff5c16] decoration-2 underline-offset-4 hover:text-[#d94306] transition-colors rounded-sm"
            >
              Sign in
            </Link>
          </p>
          <p>
            Creating a startup account?{" "}
            <Link
              to={startupSignupHref}
              className="font-semibold text-[#121110] underline decoration-[#c7b4ff] decoration-2 underline-offset-4 hover:text-[#24124a] transition-colors rounded-sm"
            >
              Create a Startup account
            </Link>
          </p>
        </div>
      </section>

      <div
        className="pb-auth-card-in w-full max-w-xl justify-self-center lg:justify-self-end"
        style={{ animationDelay: "100ms" }}
      >
        <div className="pb-auth-deck" data-deck="orange">
          <div className="pb-auth-deck-inner overflow-hidden rounded-[2rem] border border-[#121110]/12 bg-white pb-auth-shadow-mockup">
            <div className="flex items-center justify-between gap-3 bg-[#160b29] px-6 py-3.5 text-[#f9f8f5]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5c16]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c7b4ff]" aria-hidden="true" />
                <span className="ml-1 pb-auth-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                  Builder onboarding
                </span>
              </div>
              <span className="pb-auth-mono text-[10px] uppercase tracking-[0.12em] text-[#ff7a3d]">
                Proof of work
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-5 space-y-1.5">
                <h2 className="pb-auth-display-tight text-2xl sm:text-[1.75rem] text-[#121110]">
                  Create a Builder account
                </h2>
                <p className="text-sm text-[#433f3a]">
                  Add your details and the skills you want to be discovered for.
                </p>
              </div>

              {/* Social signup (Google & GitHub via Supabase OAuth) */}
              <OAuthButtons
                role="builder"
                redirect={redirect}
                providers={["google", "github"]}
                disabled={loading}
                onLoadingChange={setOauthLoading}
              />
              <p className="mt-2.5 text-center text-[11px] text-[#666059]">
                By continuing with Google or GitHub, you agree to the{" "}
                <Link to="/terms" className="underline underline-offset-2 hover:text-[#121110]">
                  Terms
                </Link>{" "}
                and{" "}
                <Link to="/privacy" className="underline underline-offset-2 hover:text-[#121110]">
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="relative my-5 flex items-center">
                <div className="flex-1 border-t border-[#121110]/12" />
                <span className="px-3 pb-auth-mono text-[10px] uppercase tracking-[0.14em] text-[#666059]">
                  or continue with email
                </span>
                <div className="flex-1 border-t border-[#121110]/12" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="full_name" className="text-[13px] font-semibold text-[#121110]">
                    Full name
                  </Label>
                  <Input
                    id="full_name"
                    required
                    value={form.full_name}
                    onChange={(e) => set("full_name", e.target.value)}
                    placeholder="Your full name"
                    className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="domain" className="text-[13px] font-semibold text-[#121110]">
                    Domain
                  </Label>
                  <Select value={form.domain} onValueChange={(v) => set("domain", v)}>
                    <SelectTrigger
                      id="domain"
                      className="pb-auth-input focus:ring-0 focus:ring-offset-0 data-[placeholder]:text-[#666059]"
                    >
                      <SelectValue placeholder="Select your primary domain" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-[#121110]/15 bg-white text-[#121110] shadow-xl">
                      <SelectGroup>
                        <SelectLabel className="pb-auth-mono text-[10px] uppercase tracking-[0.12em] text-[#666059]">
                          Core domains
                        </SelectLabel>
                        {coreDomains.map((domain) => (
                          <SelectItem
                            key={domain}
                            value={domain}
                            className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]"
                          >
                            {domain}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                      <SelectSeparator className="bg-[#121110]/10" />
                      <SelectGroup>
                        <SelectLabel className="pb-auth-mono text-[10px] uppercase tracking-[0.12em] text-[#666059]">
                          General roles &amp; other
                        </SelectLabel>
                        {generalDomains.map((domain) => (
                          <SelectItem
                            key={domain}
                            value={domain}
                            className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]"
                          >
                            {domain}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-[13px] font-semibold text-[#121110]">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@domain.com"
                    className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="password" className="text-[13px] font-semibold text-[#121110]">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={form.password}
                    onChange={(e) => set("password", e.target.value)}
                    placeholder="At least 6 characters"
                    className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="skills" className="text-[13px] font-semibold text-[#121110]">
                    Skills (comma separated)
                  </Label>
                  <Input
                    id="skills"
                    value={form.skills}
                    onChange={(e) => set("skills", e.target.value)}
                    placeholder="Solidity, Rust, AI agents, ROS 2"
                    className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="github" className="text-[13px] font-semibold text-[#121110]">
                      GitHub
                    </Label>
                    <Input
                      id="github"
                      value={form.github}
                      onChange={(e) => set("github", e.target.value)}
                      placeholder="https://github.com/you"
                      className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="linkedin" className="text-[13px] font-semibold text-[#121110]">
                      LinkedIn
                    </Label>
                    <Input
                      id="linkedin"
                      value={form.linkedin}
                      onChange={(e) => set("linkedin", e.target.value)}
                      placeholder="https://linkedin.com/in/you"
                      className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="portfolio" className="text-[13px] font-semibold text-[#121110]">
                      Portfolio
                    </Label>
                    <Input
                      id="portfolio"
                      value={form.portfolio}
                      onChange={(e) => set("portfolio", e.target.value)}
                      placeholder="https://"
                      className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="experience_level" className="text-[13px] font-semibold text-[#121110]">
                      Experience
                    </Label>
                    <Select value={form.experience_level} onValueChange={(v) => set("experience_level", v)}>
                      <SelectTrigger
                        id="experience_level"
                        className="pb-auth-input focus:ring-0 focus:ring-offset-0 data-[placeholder]:text-[#666059]"
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-[#121110]/15 bg-white text-[#121110] shadow-xl">
                        <SelectItem value="junior" className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]">
                          Junior (0-2 yrs)
                        </SelectItem>
                        <SelectItem value="mid" className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]">
                          Mid (2-5 yrs)
                        </SelectItem>
                        <SelectItem value="senior" className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]">
                          Senior (5-10 yrs)
                        </SelectItem>
                        <SelectItem value="lead" className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]">
                          Lead (10+ yrs)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Terms & Privacy consent checkbox */}
                <div className="flex items-start gap-2.5 pt-1">
                  <Checkbox
                    id="terms-consent"
                    checked={agreed}
                    onCheckedChange={(checked) => setAgreed(checked === true)}
                    className="mt-0.5 border-[#121110]/35 data-[state=checked]:bg-[#121110] data-[state=checked]:border-[#121110]"
                    required
                  />
                  <Label
                    htmlFor="terms-consent"
                    className="text-xs leading-relaxed text-[#433f3a] font-normal cursor-pointer"
                  >
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="font-semibold text-[#121110] underline decoration-[#ff5c16] underline-offset-2 hover:text-[#d94306]"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="font-semibold text-[#121110] underline decoration-[#ff5c16] underline-offset-2 hover:text-[#d94306]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </Label>
                </div>

                {/* Compact 3-point Builder Promise box */}
                <div className="rounded-2xl border border-[#121110]/12 bg-[#f5f3ee] p-4 space-y-2.5">
                  <div className="flex items-center gap-2 pb-auth-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#121110]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#ff5c16]" aria-hidden="true" />
                    <span>Builder Promise</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#433f3a] leading-snug">
                    {builderPromises.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#ff5c16] shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="pb-auth-pill-dark mt-2 h-12 w-full text-[15px] font-semibold hover:bg-[#272523] focus-visible:ring-0 focus-visible:ring-offset-0"
                  disabled={loading || oauthLoading || !agreed}
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
                  Create Builder account
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AuthShell>
  );
}
