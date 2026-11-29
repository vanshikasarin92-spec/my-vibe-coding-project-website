-- Accessible by Default: invite-only access.
--
-- Only email addresses on public.access_list can create an account, and only
-- signed-in people on the list can read the hub's content, invite figures and
-- analytics. The list is managed in the Supabase dashboard (Table editor →
-- access_list) or with SQL; the browser can't read or change it.
--
-- People already signed up but not on the list can still sign in, but they see
-- nothing: every content read below checks the list.

create table public.access_list (
  email    text primary key
           check (email = lower(email) and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  note     text,
  added_at timestamptz not null default now()
);
alter table public.access_list enable row level security;
-- No policies: nobody can read or change the list from the browser.

-- Is this address on the list? Internal helper.
create function public.email_has_access(addr text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.access_list where email = lower(trim(coalesce(addr, '')))
  );
$$;
revoke execute on function public.email_has_access(text) from public, anon, authenticated;

-- Does the signed-in person have access? Used by the app and by the policies below.
create function public.has_access()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select (select auth.uid()) is not null
     and public.email_has_access((select auth.jwt()) ->> 'email');
$$;
revoke execute on function public.has_access() from public, anon;
grant execute on function public.has_access() to authenticated;

-- Only listed addresses can create an account. Supabase Auth reports this as a
-- failed sign-up ("Database error saving new user"); the app explains it.
create function public.only_listed_signups()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.email_has_access(new.email) then
    raise exception 'This hub is invite-only. This email is not on the access list.'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;
revoke execute on function public.only_listed_signups() from public, anon, authenticated;

create trigger a_only_listed_signups before insert on auth.users
  for each row execute function public.only_listed_signups();

-- Content: readable only with access (was: anyone, signed in or not).
do $$
declare t text;
begin
  foreach t in array array[
    'library_roles', 'roles', 'role_criteria', 'role_actions', 'deadlines',
    'news_topics', 'topic_roles', 'news_items', 'news_sources',
    'resource_groups', 'resources', 'resource_roles',
    'checklists', 'checklist_items', 'checklist_item_refs'
  ] loop
    execute format('drop policy if exists "Content is readable by everyone" on public.%I', t);
    execute format(
      'create policy "Content is readable with access" on public.%I for select to authenticated using ((select public.has_access()))',
      t);
  end loop;
end;
$$;

-- Only people with access can send invites.
drop policy if exists "Send invites" on public.invites;
create policy "Send invites" on public.invites for insert to authenticated
  with check ((select public.has_access()));

-- Invite figures: people with access only.
create or replace function public.invite_metrics()
returns table (
  sent bigint, accepted bigint, pending bigint, cancelled bigint,
  acceptance_rate numeric, sent_last_7_days bigint, accepted_last_7_days bigint,
  my_sent bigint, my_accepted bigint, as_of timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    count(*),
    count(*) filter (where status = 'accepted'),
    count(*) filter (where status = 'pending'),
    count(*) filter (where status = 'cancelled'),
    round(100.0 * count(*) filter (where status = 'accepted')
          / nullif(count(*) filter (where status <> 'cancelled'), 0), 1),
    count(*) filter (where created_at >= now() - interval '7 days'),
    count(*) filter (where status = 'accepted' and responded_at >= now() - interval '7 days'),
    count(*) filter (where sender_id = auth.uid()),
    count(*) filter (where sender_id = auth.uid() and status = 'accepted'),
    now()
  from public.invites
  having public.has_access();  -- no row at all without access
$$;

-- Analytics: people with access only (site_analytics returns null otherwise).
do $$
declare def text;
begin
  select pg_get_functiondef('public.site_analytics(integer)'::regprocedure) into def;
  def := replace(def, 'case when (select auth.uid()) is null then null else',
                      'case when not public.has_access() then null else');
  if position('not public.has_access()' in def) = 0 then
    raise exception 'site_analytics: access check not applied';
  end if;
  execute def;
end;
$$;

-- The list itself is data, not code: add people in the Supabase dashboard
-- (Table editor → access_list) or with
--   insert into public.access_list (email, note) values ('name@example.com', 'Why');
-- Never commit real addresses here; this repository is public.
