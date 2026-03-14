
-- Drop all existing policies on leads
DROP POLICY IF EXISTS "Allow public insert on leads" ON public.leads;
DROP POLICY IF EXISTS "Allow public read on leads" ON public.leads;
DROP POLICY IF EXISTS "Allow public update on leads" ON public.leads;

-- Drop all existing policies on searches
DROP POLICY IF EXISTS "Allow public insert on searches" ON public.searches;
DROP POLICY IF EXISTS "Allow public read on searches" ON public.searches;

-- Leads: only authenticated users
CREATE POLICY "Authenticated read leads" ON public.leads FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated insert leads" ON public.leads FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated update leads" ON public.leads FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

-- Searches: only authenticated users
CREATE POLICY "Authenticated read searches" ON public.searches FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated insert searches" ON public.searches FOR INSERT TO authenticated WITH CHECK (true);
