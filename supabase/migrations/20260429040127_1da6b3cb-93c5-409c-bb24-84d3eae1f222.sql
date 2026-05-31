-- Restrict admin to a single hardcoded email: sureshmoulya32@gmail.com
CREATE OR REPLACE FUNCTION public.claim_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  current_uid UUID := auth.uid();
  current_email TEXT;
  admin_count INT;
BEGIN
  IF current_uid IS NULL THEN
    RAISE EXCEPTION 'Must be authenticated';
  END IF;

  SELECT email INTO current_email FROM auth.users WHERE id = current_uid;

  IF current_email IS DISTINCT FROM 'sureshmoulya32@gmail.com' THEN
    RAISE EXCEPTION 'Admin access is restricted to the owner account only';
  END IF;

  SELECT COUNT(*) INTO admin_count FROM public.user_roles WHERE role = 'admin';
  IF admin_count > 0 THEN
    RAISE EXCEPTION 'Admin already claimed';
  END IF;

  INSERT INTO public.user_roles (user_id, role) VALUES (current_uid, 'admin');
  RETURN TRUE;
END;
$$;

-- If the owner account already exists, auto-assign admin role now
INSERT INTO public.user_roles (user_id, role)
SELECT u.id, 'admin'::app_role
FROM auth.users u
WHERE u.email = 'sureshmoulya32@gmail.com'
  AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin')
LIMIT 1;

-- Auto-grant admin on signup if email matches owner
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''), NEW.email);

  IF NEW.email = 'sureshmoulya32@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin'::app_role)
    ON CONFLICT DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;
