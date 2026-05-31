
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

DROP POLICY "Anyone can submit contact" ON public.contacts;
CREATE POLICY "Anyone can submit valid contact" ON public.contacts
  FOR INSERT WITH CHECK (
    length(name) > 0 AND length(name) <= 100
    AND length(email) > 3 AND length(email) <= 255
    AND length(message) > 0 AND length(message) <= 2000
  );
