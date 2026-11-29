-- Accessible by Default: invites are for admins only.
--
-- Only an admin (access_list.is_admin) can send invites or see the invite
-- figures. Everyone with access can still see invites addressed to them, and
-- signing in still accepts them. Who is an admin is data, set in the
-- dashboard; never commit real addresses here (public repo).

drop policy if exists "Send invites" on public.invites;
create policy "Send invites" on public.invites for insert to authenticated
  with check ((select public.is_admin()));

-- Invite figures: admins only (no row at all for anyone else).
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
  having public.is_admin();
$$;
