-- CashKaro Connect: leads + sandbox schema

create or replace function public.is_work_email(email text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select email is not null
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'
    and lower(split_part(email, '@', 2)) not in (
      'gmail.com','googlemail.com','yahoo.com','yahoo.in','yahoo.co.in','outlook.com',
      'hotmail.com','live.com','icloud.com','rediffmail.com','proton.me','protonmail.com','aol.com'
    );
$$;

-- Leads: written only by the `leads` edge function (service role). No client access.
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  intent text not null check (intent in ('sandbox','talk')),
  name text not null check (char_length(name) between 1 and 120),
  work_email text not null check (public.is_work_email(work_email) and char_length(work_email) <= 200),
  company text not null check (char_length(company) between 1 and 160),
  role text check (char_length(role) <= 80),
  app_category text check (char_length(app_category) <= 80),
  monthly_users text check (char_length(monthly_users) <= 40),
  message text check (char_length(message) <= 2000),
  estimate jsonb
);
alter table public.leads enable row level security;

-- Partners: one sandbox account per signed-in user.
create table public.partners (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique default auth.uid() references auth.users(id) on delete cascade,
  partner_key text not null unique default ('pk_test_' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 20)),
  company text not null check (char_length(company) between 1 and 160),
  contact_name text check (char_length(contact_name) <= 120),
  role text check (char_length(role) <= 80),
  app_category text check (char_length(app_category) <= 80),
  monthly_users text check (char_length(monthly_users) <= 40),
  integration_level text not null default 'widget' check (integration_level in ('link','widget','api')),
  placement text not null default 'post-salary-credit' check (placement in ('post-salary-credit','home-banner','rewards-menu')),
  brand_color text not null default '#0036DA' check (brand_color ~ '^#[0-9A-Fa-f]{6}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.partners enable row level security;

create policy "partners_select_own" on public.partners
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "partners_insert_own_work_email" on public.partners
  for insert to authenticated
  with check (owner_id = (select auth.uid()) and public.is_work_email((select auth.jwt()) ->> 'email'));
create policy "partners_update_own" on public.partners
  for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

revoke all on public.partners from anon, authenticated;
grant select on public.partners to authenticated;
grant insert (company, contact_name, role, app_category, monthly_users) on public.partners to authenticated;
grant update (company, contact_name, role, app_category, monthly_users, integration_level, placement, brand_color) on public.partners to authenticated;

-- Sandbox applications: test data only. Never real applicants.
create table public.sandbox_applications (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partners(id) on delete cascade,
  reference text not null unique default ('APP-T-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  card_alias text not null check (char_length(card_alias) <= 120),
  card_name text not null check (char_length(card_name) <= 160),
  placement text not null default 'post-salary-credit',
  source text not null default 'console' check (source in ('console','hosted')),
  stage smallint not null default 1 check (stage between 1 and 4),
  declined boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index sandbox_applications_partner_idx on public.sandbox_applications (partner_id, created_at desc);
alter table public.sandbox_applications enable row level security;
create policy "apps_select_own" on public.sandbox_applications
  for select to authenticated
  using (partner_id in (select id from public.partners where owner_id = (select auth.uid())));
revoke all on public.sandbox_applications from anon, authenticated;
grant select on public.sandbox_applications to authenticated;

create table public.sandbox_events (
  id bigint generated always as identity primary key,
  partner_id uuid not null references public.partners(id) on delete cascade,
  application_id uuid references public.sandbox_applications(id) on delete cascade,
  type text not null check (type in (
    'offer.clicked','match.completed','application.started','application.verified',
    'application.approved','application.declined','payout.recorded','card.dispatched')),
  placement text,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index sandbox_events_partner_idx on public.sandbox_events (partner_id, created_at desc);
alter table public.sandbox_events enable row level security;
create policy "events_select_own" on public.sandbox_events
  for select to authenticated
  using (partner_id in (select id from public.partners where owner_id = (select auth.uid())));
revoke all on public.sandbox_events from anon, authenticated;
grant select on public.sandbox_events to authenticated;

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end; $$;
create trigger partners_touch before update on public.partners
  for each row execute function public.touch_updated_at();
create trigger apps_touch before update on public.sandbox_applications
  for each row execute function public.touch_updated_at();

-- Signed-in partner actions. SECURITY DEFINER so clients need no direct write access;
-- every function resolves the caller's own partner row from auth.uid().
create or replace function public.sandbox_start_application(p_card_alias text, p_card_name text)
returns public.sandbox_applications
language plpgsql security definer set search_path = '' as $$
declare
  v_partner public.partners;
  v_app public.sandbox_applications;
  v_count int;
begin
  select * into v_partner from public.partners where owner_id = auth.uid();
  if v_partner.id is null then raise exception 'No sandbox account'; end if;
  select count(*) into v_count from public.sandbox_applications where partner_id = v_partner.id;
  if v_count >= 200 then raise exception 'Sandbox limit reached. Reset the sandbox to continue.'; end if;

  insert into public.sandbox_applications (partner_id, card_alias, card_name, placement, source)
  values (v_partner.id, left(p_card_alias, 120), left(p_card_name, 160), v_partner.placement, 'console')
  returning * into v_app;

  insert into public.sandbox_events (partner_id, application_id, type, placement, detail) values
    (v_partner.id, v_app.id, 'offer.clicked', v_partner.placement, '{}'::jsonb),
    (v_partner.id, v_app.id, 'match.completed', v_partner.placement, '{}'::jsonb),
    (v_partner.id, v_app.id, 'application.started', v_partner.placement,
      jsonb_build_object('reference', v_app.reference, 'card', v_app.card_name));
  return v_app;
end; $$;

create or replace function public.sandbox_advance_application(p_reference text, p_decline boolean default false)
returns public.sandbox_applications
language plpgsql security definer set search_path = '' as $$
declare
  v_partner_id uuid;
  v_app public.sandbox_applications;
  v_ref jsonb;
begin
  select id into v_partner_id from public.partners where owner_id = auth.uid();
  select * into v_app from public.sandbox_applications
    where reference = p_reference and partner_id = v_partner_id for update;
  if v_app.id is null then raise exception 'Application not found'; end if;
  if v_app.declined or v_app.stage >= 4 then return v_app; end if;
  v_ref := jsonb_build_object('reference', v_app.reference, 'card', v_app.card_name);

  if p_decline and v_app.stage <= 2 then
    update public.sandbox_applications set declined = true where id = v_app.id returning * into v_app;
    insert into public.sandbox_events (partner_id, application_id, type, placement, detail)
      values (v_partner_id, v_app.id, 'application.declined', v_app.placement, v_ref);
    return v_app;
  end if;

  update public.sandbox_applications set stage = stage + 1 where id = v_app.id returning * into v_app;
  if v_app.stage = 2 then
    insert into public.sandbox_events (partner_id, application_id, type, placement, detail)
      values (v_partner_id, v_app.id, 'application.verified', v_app.placement, v_ref);
  elsif v_app.stage = 3 then
    insert into public.sandbox_events (partner_id, application_id, type, placement, detail) values
      (v_partner_id, v_app.id, 'application.approved', v_app.placement, v_ref),
      (v_partner_id, v_app.id, 'payout.recorded', v_app.placement, v_ref || jsonb_build_object('test', true));
  elsif v_app.stage = 4 then
    insert into public.sandbox_events (partner_id, application_id, type, placement, detail)
      values (v_partner_id, v_app.id, 'card.dispatched', v_app.placement, v_ref);
  end if;
  return v_app;
end; $$;

create or replace function public.sandbox_reset()
returns void
language plpgsql security definer set search_path = '' as $$
declare v_partner_id uuid;
begin
  select id into v_partner_id from public.partners where owner_id = auth.uid();
  if v_partner_id is null then return; end if;
  delete from public.sandbox_events where partner_id = v_partner_id;
  delete from public.sandbox_applications where partner_id = v_partner_id;
end; $$;

revoke execute on function public.sandbox_start_application(text, text) from public, anon;
revoke execute on function public.sandbox_advance_application(text, boolean) from public, anon;
revoke execute on function public.sandbox_reset() from public, anon;
grant execute on function public.sandbox_start_application(text, text) to authenticated;
grant execute on function public.sandbox_advance_application(text, boolean) to authenticated;
grant execute on function public.sandbox_reset() to authenticated;
