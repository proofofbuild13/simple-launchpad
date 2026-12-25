import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { getRoleHomePath } from "@/lib/authNavigation";
import { AuthShell } from "./AuthShell";
import { OAUTH_CONTEXT_KEY } from "./OAuthButtons";

const safeRelativePath = (value: string | null | undefined): string | null => {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return null;
  return value;
};

const readStoredContext = (): { role?: string; redirect?: string; provider?: string } => {
  try {
    const raw = sessionStorage.getItem(OAUTH_CONTEXT_KEY);
    if (!raw) return {};
    sessionStorage.removeItem(OAUTH_CONTEXT_KEY);
    return JSON.parse(raw) as { role?: string; redirect?: string; provider?: string };
  } catch {
    return {};
  }
};

const formatProviderLabel = (provider: string | undefined): string => {
  if (provider === "google") return "Google";
  if (provider === "github") return "GitHub";
  return "OAuth";
};

export default function OAuthCallback() {
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const [status, setStatus] = useState("Completing sign-in...");

  useEffect(() => {
    let active = true;

    const finishAuth = async () => {
      const stored = readStoredContext();
      const requestedRole = sp.get("role") || stored.role || null;
      const safeRedirect = safeRelativePath(sp.get("redirect")) ?? safeRelativePath(stored.redirect);

      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (!active) return;

      if (sessionError || !sessionData.session?.user) {
        toast.error("We couldn't complete sign-in. Please try again.");
        navigate(safeRedirect ? `/login?redirect=${encodeURIComponent(safeRedirect)}` : "/login", { replace: true });
        return;
      }

      const user = sessionData.session.user;
      const providerLabel = formatProviderLabel(stored.provider || user.app_metadata?.provider);
      setStatus("Checking your account...");

      const { data: existingRoleData, error: roleError } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!active) return;

      if (roleError) {
        toast.error("Signed in, but couldn't verify your role. Please sign in again.");
        navigate("/login", { replace: true });
        return;
      }

      if (existingRoleData?.role) {
        const home = getRoleHomePath(existingRoleData.role);
        navigate(safeRedirect || home || "/dashboard", { replace: true });
        return;
      }

      const meta = user.user_metadata ?? {};
      const fullName =
        meta.full_name || meta.name || meta.user_name || user.email?.split("@")[0] || "Member";

      if (requestedRole === "builder") {
        setStatus("Setting up your Builder profile...");
        const githubHandle = meta.user_name || meta.preferred_username;
        const githubUrl = githubHandle ? `https://github.com/${githubHandle}` : null;

        await supabase.from("user_roles").insert({ user_id: user.id, role: "builder" });
        await supabase.from("builder_profiles").upsert({
          id: user.id,
          full_name: fullName,
          avatar_url: meta.avatar_url || null,
          github: githubUrl,
        });

        toast.success(`Builder account connected via ${providerLabel}`);
        navigate(safeRedirect || getRoleHomePath("builder") || "/collective", { replace: true });
        return;
      }

      if (requestedRole === "startup") {
        setStatus("Setting up your Startup profile...");
        await supabase.from("user_roles").insert({ user_id: user.id, role: "startup" });
        await supabase.from("startup_profiles").upsert({
          id: user.id,
          company_name: fullName,
          founder_name: fullName,
        });

        toast.success(`Startup account connected via ${providerLabel}`);
        navigate(safeRedirect || getRoleHomePath("startup") || "/startup", { replace: true });
        return;
      }

      // New OAuth user without an explicit role — send them to choose Startup or Builder.
      navigate(
        safeRedirect ? `/register?redirect=${encodeURIComponent(safeRedirect)}` : "/register",
        { replace: true }
      );
    };

    const timer = window.setTimeout(finishAuth, 120);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [navigate, sp]);

  return (
    <AuthShell accent="split" mainClassName="container flex min-h-[calc(100vh-5rem)] items-center justify-center">
      <div className="rounded-[2rem] border border-[#121110]/12 bg-white px-8 py-10 text-center space-y-4 pb-auth-shadow-card">
        <Loader2 className="h-7 w-7 animate-spin mx-auto text-[#ff5c16]" aria-hidden="true" />
        <p className="text-sm font-semibold text-[#121110]">{status}</p>
      </div>
    </AuthShell>
  );
}
