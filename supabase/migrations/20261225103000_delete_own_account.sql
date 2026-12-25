-- Allow an authenticated non-admin user to permanently delete their own account data.
-- Called by the `delete-own-account` Edge Function immediately before
-- `auth.admin.deleteUser(uid)` removes the auth.users row (cascading any remaining FKs).

CREATE OR REPLACE FUNCTION public.delete_own_account_data()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  _user_id uuid := auth.uid();
  reasons text[] := ARRAY[]::text[];
  active_contracts int;
  unsettled_payments int;
  open_disputes int;
  unpaid_invoices int;
BEGIN
  IF _user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF public.has_role(_user_id, 'admin'::app_role)
     OR public.has_role(_user_id, 'super_admin'::app_role) THEN
    RETURN jsonb_build_object(
      'blocked', true,
      'reasons', jsonb_build_array('Administrator accounts must be deleted by a super_admin.')
    );
  END IF;

  SELECT count(*) INTO active_contracts FROM public.contracts
    WHERE (founder_id = _user_id OR builder_id = _user_id)
      AND status NOT IN ('cancelled', 'completed');

  SELECT count(*) INTO unsettled_payments FROM public.payment_records
    WHERE (startup_id = _user_id OR builder_id = _user_id)
      AND status NOT IN ('settled', 'cancelled');

  SELECT count(*) INTO open_disputes FROM public.disputes d
    WHERE d.status = 'open'
      AND (
        d.raised_by = _user_id
        OR EXISTS (
          SELECT 1 FROM public.contracts c
          WHERE c.id = d.contract_id
            AND (c.founder_id = _user_id OR c.builder_id = _user_id)
        )
      );

  SELECT count(*) INTO unpaid_invoices FROM public.commission_invoices ci
    JOIN public.payment_records pr ON pr.id = ci.payment_record_id
    WHERE (pr.startup_id = _user_id OR pr.builder_id = _user_id)
      AND ci.status IN ('generated', 'overdue');

  IF active_contracts > 0 THEN
    reasons := array_append(reasons, active_contracts || ' active contract(s)');
  END IF;
  IF unsettled_payments > 0 THEN
    reasons := array_append(reasons, unsettled_payments || ' unsettled payment(s)');
  END IF;
  IF open_disputes > 0 THEN
    reasons := array_append(reasons, open_disputes || ' open dispute(s)');
  END IF;
  IF unpaid_invoices > 0 THEN
    reasons := array_append(reasons, unpaid_invoices || ' unpaid commission invoice(s)');
  END IF;

  IF array_length(reasons, 1) > 0 THEN
    RETURN jsonb_build_object('blocked', true, 'reasons', to_jsonb(reasons));
  END IF;

  -- Detach non-cascading reference before deleting auth.users
  UPDATE public.community_challenges SET created_by = NULL WHERE created_by = _user_id;

  -- Remove user-owned domain records using actual schema column names
  DELETE FROM public.saved_projects WHERE user_id = _user_id;
  DELETE FROM public.saved_builders WHERE founder_id = _user_id OR builder_id = _user_id;
  DELETE FROM public.followed_startups WHERE builder_id = _user_id OR startup_id = _user_id;
  DELETE FROM public.payment_methods WHERE user_id = _user_id;
  DELETE FROM public.engagements WHERE user_id = _user_id;
  DELETE FROM public.collective_comments WHERE user_id = _user_id;
  DELETE FROM public.room_posts WHERE author_id = _user_id;
  DELETE FROM public.community_submissions WHERE builder_id = _user_id;
  DELETE FROM public.certifications WHERE user_id = _user_id;
  DELETE FROM public.experiences WHERE user_id = _user_id;
  DELETE FROM public.educations WHERE user_id = _user_id;
  DELETE FROM public.notifications WHERE user_id = _user_id;
  DELETE FROM public.user_status WHERE user_id = _user_id;
  DELETE FROM public.user_roles WHERE user_id = _user_id;
  DELETE FROM public.builder_profiles WHERE id = _user_id;
  DELETE FROM public.startup_profiles WHERE id = _user_id;
  DELETE FROM public.profiles WHERE id = _user_id;

  RETURN jsonb_build_object('blocked', false, 'deleted', true);
END;
$function$;

REVOKE ALL ON FUNCTION public.delete_own_account_data() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_own_account_data() TO authenticated;
