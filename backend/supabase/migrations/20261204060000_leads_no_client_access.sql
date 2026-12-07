-- Leads are written only by the `leads` edge function (service role).
revoke all on public.leads from anon, authenticated;
