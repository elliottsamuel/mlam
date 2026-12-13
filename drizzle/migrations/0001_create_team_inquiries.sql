CREATE TABLE public.team_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company_size text NOT NULL,
  programs text[] NOT NULL DEFAULT '{}',
  note text,
  form_id text NOT NULL DEFAULT 'mlam-team',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.team_inquiries TO service_role;
ALTER TABLE public.team_inquiries ENABLE ROW LEVEL SECURITY;