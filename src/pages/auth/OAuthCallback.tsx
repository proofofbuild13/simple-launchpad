import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { getRoleHomePath } from "@/lib/authNavigation";
import { AuthShell } from "./AuthShell";
import { OAUTH_CONTEXT_KEY } from "./OAuthButtons";

const safeRelativePath = (value: string | null | undefined): string | null => {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return null;
  return value;
};

const peekStoredContext = (): { role?: string; redirect?: string; provider?: string } => {
  try {
    const raw = sessionStorage.getItem(OAUTH_CONTEXT_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as { role?: string; redirect?: string; provider?: string };
  } catch {
    return {};
  }
};

const clearStoredContext = () => {
  try {
    sessionStorage.removeItem(OAUTH_CONTEXT_KEY);
  } catch {
    // ignore storage errors
  }
};

const waitForSession = async (): Promise<Session | null> => {
  const { data } = await supabase.auth.getSession();
  if (data.session?.user) return data.session;

  const hasOAuthParams =
    window.location.hash.includes("access_token=") ||
    new URLSearchParams(window.location.search).has("code");

  if (!hasOAuthParams) return null;

  return new Promise((resolve) => {
    let settled = false;
    const finish = (session: Session | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      sub.subscription.unsubscribe();
      resolve(session);
    };

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) finish(session);
    });

    const timer = window.setTimeout(async () => {
      const retry = await supabase.auth.getSession();
      finish(retry.data.session ?? null);
    }, 4000);
  });
};

export default function OAuthCallback() {
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const { refreshRole } = useAuth();
  const [status, setStatus] = useState("Completing sign-in...");

  useEffect(() => {
    let active = true;

    const finishAuth = async () => {
      const stored = peekStoredContext();
      const requestedRole = sp.get("role") || stored.role || null;
      const safeRedirect = safeRelativePath(sp.get("redirect")) ?? safeRelativePath(stored.redirect);

      const session = await waitForSession();
      if (!active) return;

      if (!session?.user) {
        clearStoredContext();
        toast.error("We couldn't complete sign-in. Please try again.");
        navigate(
          safeRedirect ? `/login?redirect=${encodeURIComponent(safeRedirect)}` : "/login",
          { replace: true }
        );
        return;
      }

      const user = session.user;
      setStatus("Checking your account...");

      const { data: existingRoleData, error: roleError } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!active) return;

      if (roleError) {
        clearStoredContext();
        toast.error("Signed in, but couldn't verify your role. Please sign in again.");
        navigate("/login", { replace: true });
        return;
      }

      // Existing account: refresh role in AuthContext and route straight to their workspace.
      if (existingRoleData?.role) {
        clearStoredContext();
        await refreshRole();
        if (!active) return;
        const home = getRoleHomePath(existingRoleData.role);
        if (existingRoleData.role === "admin" || existingRoleData.role === "super_admin") {
          navigate(safeRedirect || "/admin", { replace: true });
        } else {
          navigate(safeRedirect || home || "/dashboard", { replace: true });
        }
        return;
      }

      // Brand-new OAuth account: send them through the same full account-creation form
      // (with their Google/GitHub details pre-filled) rather than auto-creating a blank profile.
      clearStoredContext();
      const redirectParam = safeRedirect ? `?redirect=${encodeURIComponent(safeRedirect)}` : "";

      if (requestedRole === "builder") {
        toast.info("One more step — complete your Builder profile to finish signup.");
        navigate(`/register/builder${redirectParam}`, { replace: true });
        return;
      }

      if (requestedRole === "startup") {
        toast.info("One more step — complete your Startup profile to finish signup.");
        navigate(`/register/startup${redirectParam}`, { replace: true });
        return;
      }

      toast.info("Choose Startup or Builder to finish creating your account.");
      navigate(`/register${redirectParam}`, { replace: true });
    };

    finishAuth();
    return () => {
      active = false;
    };
  }, [navigate, refreshRole, sp]);

  return (
    <AuthShell accent="split" mainClassName="container flex min-h-[calc(100vh-5rem)] items-center justify-center">
      <div className="rounded-[2rem] border border-[#121110]/12 bg-white px-8 py-10 text-center space-y-4 pb-auth-shadow-card">
        <Loader2 className="h-7 w-7 animate-spin mx-auto text-[#ff5c16]" aria-hidden="true" />
        <p className="text-sm font-semibold text-[#121110]">{status}</p>
      </div>
    </AuthShell>
  );
}
