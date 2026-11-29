-- Accessible by Default: hub admins.
--
-- Analytics is for admins only. An admin is someone on the access list with
-- is_admin set (Table editor → access_list → is_admin). Who is an admin is
-- data, set in the dashboard; never commit real addresses here (public repo).

alter table public.access_list add column is_admin boolean not null default false;

-- Is the signed-in person an admin? Used by the app (to show Analytics) and by
-- site_analytics() below.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select (select auth.uid()) is not null
     and exists (
       select 1 from public.access_list
        where email = lower(trim(coalesce((select auth.jwt()) ->> 'email', '')))
          and is_admin
     );
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Analytics: admins only (returns null for everyone else).
do $$
declare def text;
begin
  select pg_get_functiondef('public.site_analytics(integer)'::regprocedure) into def;
  def := replace(def, 'case when not public.has_access() then null else',
                      'case when not public.is_admin() then null else');
  if position('not public.is_admin()' in def) = 0 then
    raise exception 'site_analytics: admin check not applied';
  end if;
  execute def;
end;
$$;
