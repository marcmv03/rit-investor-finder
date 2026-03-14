
CREATE TABLE public.searches (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  query text NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT searches_pkey PRIMARY KEY (id)
);

ALTER TABLE public.searches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on searches" ON public.searches FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow public insert on searches" ON public.searches FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.leads (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  search_id uuid,
  full_name text,
  company text,
  position text,
  status text DEFAULT 'pending'::text,
  luxury_score integer,
  wealth_signals text,
  education text,
  revenue text,
  linkedin_url text,
  created_at timestamp with time zone DEFAULT now(),
  first_name text,
  last_name text,
  email text,
  company_summary text,
  company_size bigint,
  location text,
  main_interests text,
  life_stage text,
  CONSTRAINT leads_pkey PRIMARY KEY (id),
  CONSTRAINT leads_search_id_fkey FOREIGN KEY (search_id) REFERENCES public.searches(id)
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on leads" ON public.leads FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow public insert on leads" ON public.leads FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Allow public update on leads" ON public.leads FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

ALTER PUBLICATION supabase_realtime ADD TABLE public.leads;
