CREATE OR REPLACE FUNCTION public.claim_admin()
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE uid uuid; verified_email text;
BEGIN
  uid := auth.uid();
  IF uid IS NULL THEN RETURN false; END IF;
  SELECT lower(email) INTO verified_email FROM auth.users WHERE id = uid AND email_confirmed_at IS NOT NULL;
  IF verified_email IS DISTINCT FROM 'codewitharrow@gmail.com' THEN RETURN false; END IF;
  INSERT INTO public.admins(user_id, email) VALUES (uid, verified_email) ON CONFLICT (user_id) DO NOTHING;
  RETURN EXISTS (SELECT 1 FROM public.admins WHERE user_id = uid);
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.claim_admin() FROM PUBLIC, anon, authenticated;
INSERT INTO public.admins(user_id, email)
SELECT id, lower(email) FROM auth.users WHERE lower(email)='codewitharrow@gmail.com' AND email_confirmed_at IS NOT NULL
ON CONFLICT (user_id) DO NOTHING;