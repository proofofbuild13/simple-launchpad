import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { ArrowUpRight, Building2, Code2, Loader2, LockKeyhole } from "lucide-react";
import { getRoleHomePath } from "@/lib/authNavigation";
import { AuthShell } from "./AuthShell";
import { OAuthButtons } from "./OAuthButtons";

type AccountType = "startup" | "builder";

const safeRelativePath = (value: string | null | undefined): string | null => {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return null;
  return value;
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<AccountType | "">("");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [sp] = useSearchParams();
  const roleParam = sp.get("role");
  const fromState = (location.state as { from?: { pathname?: string; search?: string } } | null)?.from;
  const fromPath = fromState?.pathname ? `${fromState.pathname}${fromState.search ?? ""}` : null;
  const redirect = safeRelativePath(sp.get("redirect")) ?? safeRelativePath(fromPath);

  useEffect(() => {
    setAccountType(roleParam === "startup" || roleParam === "builder" ? roleParam : "");
  }, [roleParam]);

  const registrationPath = (role: AccountType) => {
    const redirectParam = redirect ? `?redirect=${encodeURIComponent(redirect)}` : "";
    return `/register/${role}${redirectParam}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountType) {
      toast.error("Choose Startup or Builder before signing in.");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      setLoading(false);
      toast.error(error?.message ?? "Sign in failed");
      return;
    }

    const { data: roleData, error: roleError } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (roleError) {
      setLoading(false);
      toast.error("We couldn't confirm your account type. Please try again.");
      return;
    }

    if (roleData?.role !== accountType) {
      await supabase.auth.signOut();
      setLoading(false);
      if (roleData?.role === "startup" || roleData?.role === "builder") {
        const roleName = roleData.role === "startup" ? "Startup" : "Builder";
        toast.error(`This is a ${roleName} account. Choose ${roleName} and try again.`);
      } else {
        toast.error("This account has no Startup or Builder role. Admins can use the administrator sign-in page.");
      }
      return;
    }

    const roleHome = getRoleHomePath(roleData.role);
    const destination = redirect || roleHome;
    if (!destination) {
      await supabase.auth.signOut();
      setLoading(false);
      toast.error("We couldn't find a home for this account. Please try again.");
      return;
    }

    setLoading(false);
    toast.success(`Welcome back, ${accountType === "startup" ? "Startup" : "Builder"}`);
    navigate(destination);
  };

  const deckTone = accountType === "startup" ? "lavender" : accountType === "builder" ? "mint" : "orange";

  return (
    <AuthShell
      accent="split"
      mainClassName="container grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12"
    >
      <section className="space-y-6">
        <div className="pb-auth-rise inline-flex items-center gap-2 rounded-full border border-[#121110]/14 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 pb-auth-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#121110]">
          <LockKeyhole className="h-3.5 w-3.5 text-[#ff5c16]" aria-hidden="true" />
          <span>Member sign in</span>
        </div>

        <h1
          className="pb-auth-rise pb-auth-display-condensed text-[#121110] text-[clamp(2.8rem,6.5vw,5rem)]"
          style={{ animationDelay: "60ms" }}
        >
          Welcome{" "}
          <span className="inline-block bg-[#ff5c16] text-[#121110] px-3 pb-1 pt-0.5 rounded-2xl -rotate-1 shadow-[0_14px_28px_-14px_rgba(255,92,22,0.5)]">
            back.
          </span>
        </h1>

        <p
          className="pb-auth-rise max-w-md text-base sm:text-lg leading-relaxed text-[#433f3a]"
          style={{ animationDelay: "120ms" }}
        >
          Choose the account you use on ProofBuild. Startups and builders each go to their own workspace.
        </p>

        <div
          className="pb-auth-rise grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-2 max-w-md"
          style={{ animationDelay: "180ms" }}
        >
          <div className="flex items-start gap-3.5 rounded-2xl border border-[#121110]/10 bg-white/85 backdrop-blur-sm p-4 pb-auth-shadow-card">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c7b4ff] text-[#121110]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold tracking-[-0.02em] text-[#121110]">Startup</p>
              <p className="text-sm leading-snug text-[#433f3a]">
                Post challenges and review builder submissions.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[#121110]/10 bg-white/85 backdrop-blur-sm p-4 pb-auth-shadow-card">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#160b29] text-[#f9f8f5]">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold tracking-[-0.02em] text-[#121110]">Builder</p>
              <p className="text-sm leading-snug text-[#433f3a]">
                Find challenges, submit work, and grow your profile.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div
        className="pb-auth-card-in w-full max-w-xl justify-self-center lg:justify-self-end"
        style={{ animationDelay: "100ms" }}
      >
        <div className="pb-auth-deck" data-deck={deckTone}>
          <div className="pb-auth-deck-inner overflow-hidden rounded-[2rem] border border-[#121110]/12 bg-white pb-auth-shadow-mockup">
            <div className="flex items-center justify-between gap-3 bg-[#121110] px-6 py-3.5 text-[#f9f8f5]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5c16]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c7b4ff]" aria-hidden="true" />
                <span className="ml-1 pb-auth-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                  ProofBuild access
                </span>
              </div>
              <span className="pb-auth-mono text-[10px] uppercase tracking-[0.12em] text-[#ff7a3d]">
                {accountType === "startup"
                  ? "Startup"
                  : accountType === "builder"
                    ? "Builder"
                    : "Select role"}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-5 space-y-1.5">
                <h2 className="pb-auth-display-tight text-2xl sm:text-[1.75rem] text-[#121110]">
                  Sign in to your account
                </h2>
                <p className="text-sm text-[#433f3a]">
                  {accountType
                    ? `Continue to your ${accountType === "startup" ? "Startup" : "Builder"} space.`
                    : "Select Startup or Builder, then enter your email and password."}
                </p>
              </div>

              {/* Social sign-in (Google & GitHub via Supabase OAuth) */}
              <OAuthButtons
                role={accountType}
                redirect={redirect}
                providers={["google", "github"]}
                disabled={loading}
                onLoadingChange={setOauthLoading}
              />

              <div className="relative my-5 flex items-center">
                <div className="flex-1 border-t border-[#121110]/12" />
                <span className="px-3 pb-auth-mono text-[10px] uppercase tracking-[0.14em] text-[#666059]">
                  or continue with email
                </span>
                <div className="flex-1 border-t border-[#121110]/12" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label
                    id="account-type-label"
                    className="text-[13px] font-semibold text-[#121110]"
                  >
                    Account type
                  </Label>
                  <Tabs
                    value={accountType}
                    onValueChange={(value) => setAccountType(value as AccountType)}
                  >
                    <TabsList
                      aria-labelledby="account-type-label"
                      className="grid h-12 w-full grid-cols-2 rounded-full border border-[#121110]/10 bg-[#ece8e0] p-1"
                    >
                      <TabsTrigger
                        value="startup"
                        className="gap-2 rounded-full text-sm font-semibold text-[#433f3a] transition-colors data-[state=active]:bg-[#c7b4ff] data-[state=active]:text-[#121110] data-[state=active]:shadow-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                      >
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                        Startup
                      </TabsTrigger>
                      <TabsTrigger
                        value="builder"
                        className="gap-2 rounded-full text-sm font-semibold text-[#433f3a] transition-colors data-[state=active]:bg-[#160b29] data-[state=active]:text-white data-[state=active]:shadow-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                      >
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                        Builder
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="pb-auth-input focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>

                <Button
                  type="submit"
                  className="pb-auth-pill-dark mt-2 h-12 w-full text-[15px] font-semibold hover:bg-[#272523] focus-visible:ring-0 focus-visible:ring-offset-0"
                  disabled={loading || oauthLoading || !accountType}
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
                  Sign in as {accountType === "startup" ? "Startup" : accountType === "builder" ? "Builder" : "..."}
                </Button>
              </form>

              <div className="mt-6 space-y-3 border-t border-[#121110]/10 pt-5">
                <p className="text-center text-sm text-[#433f3a]">
                  New to ProofBuild? Create an account as a:
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to={registrationPath("startup")}
                    className="pb-auth-pill-outline inline-flex h-10 items-center justify-center gap-1.5 px-4 text-sm font-semibold"
                  >
                    <span>Startup</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={registrationPath("builder")}
                    className="pb-auth-pill-outline inline-flex h-10 items-center justify-center gap-1.5 px-4 text-sm font-semibold"
                  >
                    <span>Builder</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthShell>
  );
}