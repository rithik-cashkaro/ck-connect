-- 1. Move the privileged sandbox functions out of the API-exposed `public` schema.
--    Thin SECURITY INVOKER wrappers keep the same RPC names and arguments, so the
--    frontend is unchanged. The privileged bodies can no longer be called directly over REST.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

alter function public.sandbox_start_application(text, text) set schema private;
alter function public.sandbox_advance_application(text, boolean) set schema private;
alter function public.sandbox_reset() set schema private;

revoke execute on all functions in schema private from public, anon;
grant execute on function private.sandbox_start_application(text, text) to authenticated;
grant execute on function private.sandbox_advance_application(text, boolean) to authenticated;
grant execute on function private.sandbox_reset() to authenticated;

create function public.sandbox_start_application(p_card_alias text, p_card_name text)
returns public.sandbox_applications
language plpgsql security invoker set search_path = '' as $$
begin
  return private.sandbox_start_application(p_card_alias, p_card_name);
end; $$;

create function public.sandbox_advance_application(p_reference text, p_decline boolean default false)
returns public.sandbox_applications
language plpgsql security invoker set search_path = '' as $$
begin
  return private.sandbox_advance_application(p_reference, p_decline);
end; $$;

create function public.sandbox_reset()
returns void
language plpgsql security invoker set search_path = '' as $$
begin
  perform private.sandbox_reset();
end; $$;

revoke execute on function public.sandbox_start_application(text, text) from public, anon;
revoke execute on function public.sandbox_advance_application(text, boolean) from public, anon;
revoke execute on function public.sandbox_reset() from public, anon;
grant execute on function public.sandbox_start_application(text, text) to authenticated;
grant execute on function public.sandbox_advance_application(text, boolean) to authenticated;
grant execute on function public.sandbox_reset() to authenticated;

-- 2. Make the "no client access" rule on leads explicit (it was implicit: RLS on, no policies).
create policy "leads_no_client_access" on public.leads
  for all to anon, authenticated using (false) with check (false);

-- 3. Index the events -> applications foreign key (used by cascading deletes on reset).
create index if not exists sandbox_events_application_idx on public.sandbox_events (application_id);
