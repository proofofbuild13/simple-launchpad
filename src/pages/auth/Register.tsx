import { Link, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Code2, Home } from "lucide-react";

export default function Register() {
  const [sp] = useSearchParams();
  const redirect = sp.get("redirect");
  const registrationPath = (role: "startup" | "builder") => {
    const redirectParam = redirect ? `?redirect=${encodeURIComponent(redirect)}` : "";
    return `/register/${role}${redirectParam}`;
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

      <main className="container max-w-5xl py-10 md:py-16">
        <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
          <p className="font-mono text-sm text-primary">GET STARTED</p>
          <h1 className="font-display text-3xl font-semibold md:text-4xl">Choose your account type</h1>
          <p className="text-muted-foreground">Pick the space that matches what you want to do on ProofBuild.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="flex h-full flex-col shadow-sm">
            <CardHeader className="space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-semibold">Startup</h2>
                <p className="text-sm text-muted-foreground">For founders and teams looking for builders.</p>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-6">
              <p className="text-sm text-muted-foreground">Post a challenge, review submissions, and choose who to work with.</p>
              <Button asChild className="w-full">
                <Link to={registrationPath("startup")}>Continue as Startup</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="flex h-full flex-col shadow-sm">
            <CardHeader className="space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Code2 className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-semibold">Builder</h2>
                <p className="text-sm text-muted-foreground">For people who want to prove their skills through work.</p>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-6">
              <p className="text-sm text-muted-foreground">Find challenges, submit your work, and build a track record.</p>
              <Button asChild variant="outline" className="w-full">
                <Link to={registrationPath("builder")}>Continue as Builder</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
        </p>
      </main>
    </div>
  );
}