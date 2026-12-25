import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { AlertTriangle, Briefcase, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function Settings() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  const [openFt, setOpenFt] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [blockReasons, setBlockReasons] = useState<string[]>([]);

  useEffect(() => {
    if (!user || role !== "builder") {
      setLoaded(true);
      return;
    }
    supabase
      .from("builder_profiles")
      .select("open_to_full_time")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        setOpenFt(!!data?.open_to_full_time);
        setLoaded(true);
      });
  }, [user, role]);

  const toggle = async (v: boolean) => {
    if (!user) return;
    setOpenFt(v);
    const { error } = await supabase
      .from("builder_profiles")
      .update({ open_to_full_time: v })
      .eq("id", user.id);
    if (error) {
      toast.error(error.message);
      setOpenFt(!v);
      return;
    }
    toast.success(v ? "You're now visible for full-time roles" : "Full-time visibility off");
  };

  const handleOpenChange = (open: boolean) => {
    if (deleting) return;
    setDialogOpen(open);
    if (!open) {
      setConfirmText("");
      setBlockReasons([]);
    }
  };

  const handleDeleteAccount = async () => {
    if (!user || confirmText !== "DELETE") return;
    setDeleting(true);
    setBlockReasons([]);

    try {
      const { data, error } = await supabase.functions.invoke("delete-own-account", {
        method: "POST",
      });

      if (error) {
        toast.error(error.message || "Could not delete your account. Please try again.");
        return;
      }

      const payload = data as { blocked?: boolean; reasons?: string[]; error?: string } | null;
      if (payload?.blocked) {
        setBlockReasons(payload.reasons ?? ["Your account has active obligations that must be resolved first."]);
        return;
      }
      if (payload?.error) {
        toast.error(payload.error);
        return;
      }

      try {
        await signOut();
      } catch {
        // The auth user may already be removed server-side.
      }

      toast.success("Your account and data have been permanently deleted.");
      setDialogOpen(false);
      navigate("/", { replace: true });
    } catch (err) {
      toast.error((err as Error).message || "Could not delete your account. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-semibold">Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Email</span>
            <span className="truncate">{user?.email}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Role</span>
            <span className="capitalize">{role ?? "—"}</span>
          </div>
        </CardContent>
      </Card>

      {role === "builder" && loaded && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-emerald-600" /> Hiring preferences
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-4 p-3 border rounded-md">
              <div>
                <div className="font-medium text-sm">Open to Full-Time Roles</div>
                <div className="text-xs text-muted-foreground">
                  Show an "Open to Full-Time" badge on your profile and get prioritized notifications for new full-time roles.
                </div>
              </div>
              <Switch checked={openFt} onCheckedChange={toggle} />
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Danger zone
          </CardTitle>
          <CardDescription>
            Permanently delete your account, profile, submissions/projects, saved items, and sign-in
            credentials from the database. This action cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog open={dialogOpen} onOpenChange={handleOpenChange}>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="gap-2">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Delete account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete your account permanently?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently remove your login and all associated data from ProofBuild,
                  including your profile, messages, saved items, and history. You will not be able
                  to recover this account.
                </AlertDialogDescription>
              </AlertDialogHeader>

              {blockReasons.length > 0 && (
                <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive space-y-1">
                  <p className="font-medium">Account deletion is currently blocked:</p>
                  <ul className="list-disc pl-5 space-y-0.5">
                    {blockReasons.map((reason) => (
                      <li key={reason}>{reason}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2 py-1">
                <Label htmlFor="delete-confirm-input" className="text-sm">
                  Type <span className="font-mono font-semibold">DELETE</span> to confirm
                </Label>
                <Input
                  id="delete-confirm-input"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="DELETE"
                  autoComplete="off"
                  disabled={deleting}
                />
              </div>

              <AlertDialogFooter>
                <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
                <Button
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  disabled={deleting || confirmText !== "DELETE"}
                >
                  {deleting && <Loader2 className="h-4 w-4 mr-2 animate-spin" aria-hidden="true" />}
                  Permanently delete account
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
