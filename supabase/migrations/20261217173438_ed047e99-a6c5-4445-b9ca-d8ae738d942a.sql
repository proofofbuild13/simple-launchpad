DROP POLICY IF EXISTS edu_select_all ON public.educations;
CREATE POLICY edu_select_all ON public.educations
  FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR has_role(auth.uid(), 'startup'::app_role)
    OR has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'super_admin'::app_role)
  );

DROP POLICY IF EXISTS exp_select_all ON public.experiences;
CREATE POLICY exp_select_all ON public.experiences
  FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR has_role(auth.uid(), 'startup'::app_role)
    OR has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'super_admin'::app_role)
  );

DROP POLICY IF EXISTS cert_select_all ON public.certifications;
CREATE POLICY cert_select_all ON public.certifications
  FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR has_role(auth.uid(), 'startup'::app_role)
    OR has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'super_admin'::app_role)
  );

DROP POLICY IF EXISTS bp_select_all ON public.builder_profiles;
CREATE POLICY bp_select_all ON public.builder_profiles
  FOR SELECT TO authenticated
  USING (
    id = auth.uid()
    OR has_role(auth.uid(), 'startup'::app_role)
    OR has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'super_admin'::app_role)
  );

DROP POLICY IF EXISTS sp_select_all ON public.startup_profiles;
CREATE POLICY sp_select_all ON public.startup_profiles
  FOR SELECT TO authenticated
  USING (
    id = auth.uid()
    OR has_role(auth.uid(), 'builder'::app_role)
    OR has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'super_admin'::app_role)
  );

DROP POLICY IF EXISTS rp_select_auth ON public.room_posts;
CREATE POLICY rp_select_auth ON public.room_posts
  FOR SELECT TO authenticated
  USING (user_has_any_role(auth.uid()));

DROP POLICY IF EXISTS cs_select_auth ON public.community_submissions;
CREATE POLICY cs_select_auth ON public.community_submissions
  FOR SELECT TO authenticated
  USING (user_has_any_role(auth.uid()));

DROP POLICY IF EXISTS cc_select_auth ON public.community_challenges;
CREATE POLICY cc_select_auth ON public.community_challenges
  FOR SELECT TO authenticated
  USING (user_has_any_role(auth.uid()));

DROP POLICY IF EXISTS profiles_select_all ON public.profiles;
CREATE POLICY profiles_select_all ON public.profiles
  FOR SELECT TO authenticated
  USING (id = auth.uid() OR user_has_any_role(auth.uid()));

DROP POLICY IF EXISTS engagements_select_all ON public.engagements;
CREATE POLICY engagements_select_all ON public.engagements
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS cc_select_all ON public.collective_comments;
CREATE POLICY cc_select_all ON public.collective_comments
  FOR SELECT TO authenticated
  USING (user_has_any_role(auth.uid()));

CREATE OR REPLACE FUNCTION public.get_collective_like_counts(_entity_ids uuid[])
RETURNS TABLE(entity_id uuid, like_count bigint)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT e.entity_id, count(*)::bigint AS like_count
  FROM public.engagements AS e
  WHERE e.action = 'like'
    AND e.entity_id = ANY(COALESCE(_entity_ids, ARRAY[]::uuid[]))
    AND auth.uid() IS NOT NULL
    AND public.user_has_any_role(auth.uid())
  GROUP BY e.entity_id;
$function$;
REVOKE ALL ON FUNCTION public.get_collective_like_counts(uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_collective_like_counts(uuid[]) TO authenticated;