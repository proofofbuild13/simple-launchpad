import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return json({ error: "Missing Authorization" }, 401);
    }

    const url = Deno.env.get("SUPABASE_URL")!;
    const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const callerClient = createClient(url, anon, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData, error: userErr } = await callerClient.auth.getUser();
    if (userErr || !userData?.user) {
      return json({ error: "Invalid session" }, 401);
    }

    const userId = userData.user.id;

    // Run as the caller so auth.uid() checks inside delete_own_account_data() apply
    const { data: rpc, error: rpcErr } = await callerClient.rpc("delete_own_account_data");
    if (rpcErr) {
      return json({ error: rpcErr.message }, 400);
    }
    if ((rpc as { blocked?: boolean } | null)?.blocked) {
      return json(rpc, 200);
    }

    const admin = createClient(url, service);
    const { error: delErr } = await admin.auth.admin.deleteUser(userId);
    if (delErr) {
      return json(
        { error: `Account data removed, but auth login deletion failed: ${delErr.message}` },
        500
      );
    }

    return json({ ok: true, deleted: true }, 200);
  } catch (e) {
    return json({ error: (e as Error).message ?? "Unknown error" }, 500);
  }
});

function json(data: unknown, status: number) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
