import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Building2, Code2, Home, Loader2, LockKeyhole } from "lucide-react";
import { getRoleHomePath } from "@/lib/authNavigation";

type AccountType = "startup" | "builder";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<AccountType | "">("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const roleParam = sp.get("role");
  const redirect = sp.get("redirect");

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

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="container flex h-16 max-w-6xl items-center justify-between">
          <Button asChild variant="ghost" size="sm">
            <Link to="/">
              <Home className="mr-2 h-4 w-4" />
              Home
            </Link>
          </Button>
          <Link to="/" className="inline-flex items-center gap-2">
            <img src="/logo.png" alt="" className="h-7 w-7 object-contain" />
            <span className="font-display font-semibold">proof_of_Build</span>
          </Link>
        </div>
      </header>

      <main className="container grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 py-8 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-sm text-muted-foreground">
            <LockKeyhole className="h-4 w-4 text-primary" />
            Member sign in
          </div>
          <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">Welcome back.</h1>
          <p className="max-w-lg text-muted-foreground">
            Choose the account you use on ProofBuild. Startups and builders each go to their own workspace.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3 border-b pb-3">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium">Startup</p>
                <p className="text-sm text-muted-foreground">Post challenges and review builder submissions.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium">Builder</p>
                <p className="text-sm text-muted-foreground">Find challenges, submit work, and grow your profile.</p>
              </div>
            </div>
          </div>
        </section>

        <Card className="w-full max-w-xl justify-self-center shadow-sm">
          <CardHeader className="space-y-2">
            <h2 className="text-2xl font-semibold">Sign in to your account</h2>
            <p className="text-sm text-muted-foreground">
              {accountType
                ? `Continue to your ${accountType === "startup" ? "Startup" : "Builder"} space.`
                : "Select Startup or Builder, then enter your email and password."}
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Account type</Label>
                <Tabs value={accountType} onValueChange={(value) => setAccountType(value as AccountType)}>
                  <TabsList className="grid h-11 w-full grid-cols-2">
                    <TabsTrigger value="startup" className="gap-2">
                      <Building2 className="h-4 w-4" /> Startup
                    </TabsTrigger>
                    <TabsTrigger value="builder" className="gap-2">
                      <Code2 className="h-4 w-4" /> Builder
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading || !accountType}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign in as {accountType === "startup" ? "Startup" : accountType === "builder" ? "Builder" : "..."}
              </Button>
            </form>

            <div className="mt-5 space-y-3 border-t pt-4">
              <p className="text-center text-sm text-muted-foreground">New to ProofBuild? Create an account as a:</p>
              <div className="grid grid-cols-2 gap-3">
                <Button asChild variant="outline" size="sm">
                  <Link to={registrationPath("startup")}>Startup</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link to={registrationPath("builder")}>Builder</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}