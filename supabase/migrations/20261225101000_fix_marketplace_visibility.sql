-- Fix marketplace peer discovery so authenticated builders and startups can
-- view each other on /marketplace, /leaderboard, /builders/:id, and /startups/:id.
--
-- Column-level security is preserved: builder_profiles.phone remains revoked
-- from anon/authenticated and accessible only via get_my_builder_phone().

DROP POLICY IF EXISTS bp_select_all ON public.builder_profiles;
CREATE POLICY bp_select_all ON public.builder_profiles
  FOR SELECT TO authenticated
  USING (
    id = auth.uid()
    OR public.user_has_any_role(auth.uid())
  );

DROP POLICY IF EXISTS sp_select_all ON public.startup_profiles;
CREATE POLICY sp_select_all ON public.startup_profiles
  FOR SELECT TO authenticated
  USING (
    id = auth.uid()
    OR public.user_has_any_role(auth.uid())
  );
