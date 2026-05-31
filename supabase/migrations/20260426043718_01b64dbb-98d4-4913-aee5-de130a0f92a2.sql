ALTER TABLE public.predictions
  ADD COLUMN IF NOT EXISTS patient_name TEXT,
  ADD COLUMN IF NOT EXISTS patient_age INTEGER,
  ADD COLUMN IF NOT EXISTS patient_gender TEXT,
  ADD COLUMN IF NOT EXISTS patient_notes TEXT;

CREATE INDEX IF NOT EXISTS idx_predictions_user_patient
  ON public.predictions (user_id, patient_name);