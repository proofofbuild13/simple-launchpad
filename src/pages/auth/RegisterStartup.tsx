import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { toast } from "sonner";
import { Building2, Home, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function RegisterStartup() {
  const [form, setForm] = useState({
    company_name: "",
    founder_name: "",
    email: "",
    password: "",
    stage: "",
    website: "",
    industry: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const requestedRedirect = sp.get("redirect");
  const redirect = requestedRedirect || "/startup";
  const redirectQuery = requestedRedirect ? `?redirect=${encodeURIComponent(requestedRedirect)}` : "";
  const signInHref = `/login?role=startup${requestedRedirect ? `&redirect=${encodeURIComponent(requestedRedirect)}` : ""}`;
  const builderSignupHref = `/register/builder${redirectQuery}`;

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}${redirect}`,
        data: { full_name: form.founder_name },
      },
    });
    if (error || !data.user) {
      setLoading(false);
      toast.error(error?.message ?? "Signup failed");
      return;
    }
    const uid = data.user.id;
    await supabase.from("user_roles").insert({ user_id: uid, role: "startup" });
    await supabase.from("startup_profiles").insert({
      id: uid,
      company_name: form.company_name,
      founder_name: form.founder_name,
      stage: form.stage || null,
      website: form.website || null,
      industry: form.industry || null,
    });
    setLoading(false);
    toast.success("Account created");
    navigate(redirect);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/"><Home className="mr-2 h-4 w-4" />Home</Link>
          </Button>
          <Link to="/" className="inline-flex items-center gap-2">
            <img src="/logo.png" alt="" className="h-7 w-7 object-contain" />
            <span className="font-display font-semibold">proof_of_Build</span>
          </Link>
        </div>
      </header>
      <main className="container grid max-w-6xl items-start gap-8 py-8 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="space-y-5 lg:sticky lg:top-8">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-sm text-muted-foreground">
            <Building2 className="h-4 w-4 text-primary" />
            Startup account
          </div>
          <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">Build the next thing with the right team.</h1>
          <p className="max-w-lg text-muted-foreground">
            Post a challenge in Crypto/Web3, AI, or Robotics, then review real work from builders before you hire.
          </p>
          <div className="border-t pt-4 text-sm text-muted-foreground">
            Already have a Startup account?{" "}
            <Link to={signInHref} className="font-medium text-primary hover:underline">Sign in</Link>
          </div>
          <div className="text-sm text-muted-foreground">
            Joining as a builder?{" "}
            <Link to={builderSignupHref} className="font-medium text-primary hover:underline">Create a Builder account</Link>
          </div>
        </section>

        <Card className="w-full max-w-xl justify-self-center shadow-sm">
          <CardHeader className="space-y-2">
            <h2 className="text-2xl font-semibold">Create a Startup account</h2>
            <p className="text-sm text-muted-foreground">Tell builders who you are and what your team is working on.</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Company name</Label>
                  <Input required value={form.company_name} onChange={(e) => set("company_name", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Founder name</Label>
                  <Input required value={form.founder_name} onChange={(e) => set("founder_name", e.target.value)} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input type="email" autoComplete="email" required value={form.email} onChange={(e) => set("email", e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Password</Label>
                <Input type="password" autoComplete="new-password" required minLength={6} value={form.password} onChange={(e) => set("password", e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Startup stage</Label>
                  <Select value={form.stage} onValueChange={(v) => set("stage", v)}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="idea">Idea</SelectItem>
                      <SelectItem value="pre-seed">Pre-seed</SelectItem>
                      <SelectItem value="seed">Seed</SelectItem>
                      <SelectItem value="series-a">Series A+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Industry</Label>
                  <Input value={form.industry} onChange={(e) => set("industry", e.target.value)} placeholder="e.g. AI, Robotics, DeFi" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Website</Label>
                <Input type="url" value={form.website} onChange={(e) => set("website", e.target.value)} placeholder="https://" />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Startup account
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
