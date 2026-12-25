import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { getRoleHomePath } from "@/lib/authNavigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Building2, Check, CheckCircle2, Loader2, LogOut } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AuthShell } from "./AuthShell";
import { OAuthButtons } from "./OAuthButtons";

const formatProvider = (provider: string | undefined) => {
  if (provider === "google") return "Google";
  if (provider === "github") return "GitHub";
  return "OAuth";
};

export default function RegisterStartup() {
  const { user, role, loading: authLoading, roleLoading, refreshRole, signOut } = useAuth();
  const [form, setForm] = useState({
    company_name: "",
    founder_name: "",
    email: "",
    password: "",
    stage: "",
    website: "",
    industry: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const requestedRedirect = sp.get("redirect");
  const redirect =
    requestedRedirect && requestedRedirect.startsWith("/") && !requestedRedirect.startsWith("//")
      ? requestedRedirect
      : getRoleHomePath("startup") || "/startup";
  const redirectQuery = requestedRedirect ? `?redirect=${encodeURIComponent(requestedRedirect)}` : "";
  const signInHref = `/login?role=startup${requestedRedirect ? `&redirect=${encodeURIComponent(requestedRedirect)}` : ""}`;
  const builderSignupHref = `/register/builder${redirectQuery}`;

  // True when a user signed in via Google/GitHub but has not completed role + profile setup yet.
  const isOAuthCompletion = Boolean(user && !roleLoading && !role);
  const providerLabel = formatProvider(user?.app_metadata?.provider);

  // Pre-fill founder name from Google/GitHub metadata when completing OAuth signup.
  useEffect(() => {
    if (!user || role) return;
    const meta = user.user_metadata ?? {};
    const inferredName = meta.full_name || meta.name || meta.user_name || "";
    setForm((prev) => ({
      ...prev,
      founder_name: prev.founder_name || inferredName,
      email: prev.email || user.email || "",
    }));
  }, [user, role]);

  // If already signed in with an existing role (and not in the middle of submitting), route home.
  useEffect(() => {
    if (submitting || authLoading || roleLoading || !user || !role) return;
    const home = getRoleHomePath(role);
    navigate(role === "admin" || role === "super_admin" ? "/admin" : home || "/dashboard", {
      replace: true,
    });
  }, [authLoading, navigate, role, roleLoading, submitting, user]);

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleUseDifferentAccount = async () => {
    await signOut();
    toast.info("Signed out. You can choose a different account.");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      toast.error("Please agree to the Terms of Service and Privacy Policy to continue.");
      return;
    }

    setLoading(true);
    setSubmitting(true);

    try {
      let uid = user?.id ?? null;

      if (!isOAuthCompletion) {
        const { data, error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            emailRedirectTo: `${window.location.origin}${redirect}`,
            data: { full_name: form.founder_name },
          },
        });
        if (error || !data.user) {
          toast.error(error?.message ?? "Signup failed");
          return;
        }
        uid = data.user.id;

        if (!data.session) {
          toast.success("Account created! Please check your email to confirm and finish setup.");
          navigate(signInHref);
          return;
        }
      }

      if (!uid) {
        toast.error("Could not determine your account ID. Please try again.");
        return;
      }

      const { error: roleError } = await supabase
        .from("user_roles")
        .insert({ user_id: uid, role: "startup" });

      if (roleError && roleError.code !== "23505") {
        toast.error(roleError.message || "Could not assign Startup role.");
        return;
      }

      const { error: profileError } = await supabase
        .from("startup_profiles")
        .upsert({
          id: uid,
          company_name: form.company_name.trim(),
          founder_name: form.founder_name.trim(),
          stage: form.stage || null,
          website: form.website.trim() || null,
          industry: form.industry.trim() || null,
        });

      if (profileError) {
        toast.error(profileError.message || "Could not save Startup profile.");
        return;
      }

      await refreshRole();
      toast.success("Startup account created");
      navigate(redirect, { replace: true });
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      accent="lavender"
      mainClassName="container grid max-w-6xl items-start gap-10 py-10 sm:py-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12"
    >
      <section className="space-y-6 lg:sticky lg:top-28">
        <div className="pb-auth-rise inline-flex items-center gap-2 rounded-full border border-[#121110]/14 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 pb-auth-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#121110]">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c7b4ff] text-[#121110]">
            <Building2 className="h-3 w-3" aria-hidden="true" />
          </span>
          <span>Startup account</span>
        </div>

        <h1
          className="pb-auth-rise pb-auth-display-condensed text-[#121110] text-[clamp(2.5rem,5.4vw,4.35rem)]"
          style={{ animationDelay: "60ms" }}
        >
          Build the next thing with the{" "}
          <span className="inline-block bg-[#ff5c16] text-[#121110] px-2.5 sm:px-3.5 pb-1 pt-0.5 rounded-2xl -rotate-1">
            right team.
          </span>
        </h1>

        <p
          className="pb-auth-rise max-w-lg text-base sm:text-lg leading-relaxed text-[#433f3a]"
          style={{ animationDelay: "120ms" }}
        >
          Post a challenge in Crypto/Web3, AI, or Robotics, then review real work from builders before you hire.
        </p>

        <ul
          className="pb-auth-rise space-y-2.5 text-sm font-medium text-[#121110]"
          style={{ animationDelay: "160ms" }}
        >
          <li className="flex items-center gap-2.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#cef4d4] text-[#121110]">
              <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
            </span>
            <span>Free to post challenges</span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#cef4d4] text-[#121110]">
              <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
            </span>
            <span>Review prototypes, repos, and demos</span>
          </li>
        </ul>

        <div
          className="pb-auth-rise space-y-2 border-t border-[#121110]/12 pt-5 text-sm text-[#433f3a]"
          style={{ animationDelay: "200ms" }}
        >
          <p>
            Already have a Startup account?{" "}
            <Link
              to={signInHref}
              className="font-semibold text-[#121110] underline decoration-[#ff5c16] decoration-2 underline-offset-4 hover:text-[#d94306] transition-colors rounded-sm"
            >
              Sign in
            </Link>
          </p>
          <p>
            Joining as a builder?{" "}
            <Link
              to={builderSignupHref}
              className="font-semibold text-[#121110] underline decoration-[#c7b4ff] decoration-2 underline-offset-4 hover:text-[#24124a] transition-colors rounded-sm"
            >
              Create a Builder account
            </Link>
          </p>
        </div>
      </section>

      <div
        className="pb-auth-card-in w-full max-w-xl justify-self-center lg:justify-self-end"
        style={{ animationDelay: "100ms" }}
      >
        <div className="pb-auth-deck" data-deck="lavender">
          <div className="pb-auth-deck-inner overflow-hidden rounded-[2rem] border border-[#121110]/12 bg-white pb-auth-shadow-mockup">
            <div className="flex items-center justify-between gap-3 bg-[#121110] px-6 py-3.5 text-[#f9f8f5]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5c16]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c7b4ff]" aria-hidden="true" />
                <span className="ml-1 pb-auth-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                  Startup onboarding
                </span>
              </div>
              <span className="pb-auth-mono text-[10px] uppercase tracking-[0.12em] text-[#c7b4ff]">
                {isOAuthCompletion ? "Complete profile" : "Free to post"}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-5 space-y-1.5">
                <h2 className="pb-auth-display-tight text-2xl sm:text-[1.75rem] text-[#121110]">
                  {isOAuthCompletion ? "Finish your Startup profile" : "Create a Startup account"}
                </h2>
                <p className="text-sm text-[#433f3a]">
                  {isOAuthCompletion
                    ? "Your account is connected. Add your company details below to finish creating your Startup account."
                    : "Tell builders who you are and what your team is working on."}
                </p>
              </div>

              {isOAuthCompletion ? (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#121110]/12 bg-[#ebe4ff]/65 px-4 py-3 text-sm">
                  <div className="flex items-center gap-2 min-w-0 text-[#121110]">
                    <CheckCircle2 className="h-4 w-4 text-[#24124a] shrink-0" aria-hidden="true" />
                    <span className="truncate font-medium">
                      Connected via {providerLabel}: {user?.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleUseDifferentAccount}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#121110] underline underline-offset-2 hover:text-[#d94306] shrink-0"
                  >
                    <LogOut className="h-3 w-3" aria-hidden="true" />
                    Switch account
                  </button>
                </div>
              ) : (
                <>
                  <OAuthButtons
                    role="startup"
                    redirect={redirect}
                    providers={["google"]}
                    disabled={loading}
                    onLoadingChange={setOauthLoading}
                  />
                  <p className="mt-2.5 text-center text-[11px] text-[#666059]">
                    After connecting Google, you'll complete this same Startup profile form.
                  </p>

                  <div className="relative my-5 flex items-center">
                    <div className="flex-1 border-t border-[#121110]/12" />
                    <span className="px-3 pb-auth-mono text-[10px] uppercase tracking-[0.14em] text-[#666059]">
                      or continue with email
                    </span>
                    <div className="flex-1 border-t border-[#121110]/12" />
                  </div>
                </>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="company_name" className="text-[13px] font-semibold text-[#121110]">
                      Company name
                    </Label>
                    <Input
                      id="company_name"
                      required
                      value={form.company_name}
                      onChange={(e) => set("company_name", e.target.value)}
                      placeholder="Acme Labs"
                      className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="founder_name" className="text-[13px] font-semibold text-[#121110]">
                      Founder name
                    </Label>
                    <Input
                      id="founder_name"
                      required
                      value={form.founder_name}
                      onChange={(e) => set("founder_name", e.target.value)}
                      placeholder="Your name"
                      className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                </div>

                {!isOAuthCompletion && (
                  <>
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
                        placeholder="founder@company.com"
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
                  </>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="stage" className="text-[13px] font-semibold text-[#121110]">
                      Startup stage
                    </Label>
                    <Select value={form.stage} onValueChange={(v) => set("stage", v)}>
                      <SelectTrigger
                        id="stage"
                        className="pb-auth-input focus:ring-0 focus:ring-offset-0 data-[placeholder]:text-[#666059]"
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-[#121110]/15 bg-white text-[#121110] shadow-xl">
                        <SelectItem value="idea" className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]">
                          Idea
                        </SelectItem>
                        <SelectItem value="pre-seed" className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]">
                          Pre-seed
                        </SelectItem>
                        <SelectItem value="seed" className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]">
                          Seed
                        </SelectItem>
                        <SelectItem value="series-a" className="rounded-lg focus:bg-[#ebe4ff] focus:text-[#121110]">
                          Series A+
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="industry" className="text-[13px] font-semibold text-[#121110]">
                      Industry
                    </Label>
                    <Input
                      id="industry"
                      value={form.industry}
                      onChange={(e) => set("industry", e.target.value)}
                      placeholder="e.g. AI, Robotics, DeFi"
                      className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="website" className="text-[13px] font-semibold text-[#121110]">
                    Website
                  </Label>
                  <Input
                    id="website"
                    type="url"
                    value={form.website}
                    onChange={(e) => set("website", e.target.value)}
                    placeholder="https://"
                    className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>

                {/* Terms & Privacy consent checkbox */}
                <div className="flex items-start gap-2.5 pt-1">
                  <Checkbox
                    id="startup-terms-consent"
                    checked={agreed}
                    onCheckedChange={(checked) => setAgreed(checked === true)}
                    className="mt-0.5 border-[#121110]/35 data-[state=checked]:bg-[#121110] data-[state=checked]:border-[#121110]"
                    required
                  />
                  <Label
                    htmlFor="startup-terms-consent"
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

                <Button
                  type="submit"
                  className="pb-auth-pill-dark mt-2 h-12 w-full text-[15px] font-semibold hover:bg-[#272523] focus-visible:ring-0 focus-visible:ring-offset-0"
                  disabled={loading || oauthLoading || !agreed}
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
                  {isOAuthCompletion ? "Complete Startup account" : "Create Startup account"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AuthShell>
  );
}
