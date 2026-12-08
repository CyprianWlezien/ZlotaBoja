-- Neon Awards: uruchom cały ten plik w Supabase: SQL Editor → New query → Run.

create table if not exists public.votes (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid(),
  username text not null check (char_length(username) between 2 and 32),
  category_id text not null,
  category_title text not null,
  nominee_name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, category_id)
);

alter table public.votes enable row level security;

grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.votes to authenticated;
grant usage, select on sequence public.votes_id_seq to authenticated;

drop policy if exists "users insert own votes" on public.votes;
create policy "users insert own votes" on public.votes
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "users update own votes" on public.votes;
create policy "users update own votes" on public.votes
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "users delete own votes" on public.votes;
create policy "users delete own votes" on public.votes
  for delete to authenticated using (auth.uid() = user_id);

create or replace function public.get_vote_results()
returns table (category_id text, category_title text, nominee_name text, total_votes bigint)
language sql
security definer
set search_path = public
as $$
  select category_id, category_title, nominee_name, count(*)::bigint as total_votes
  from public.votes
  group by category_id, category_title, nominee_name
  order by category_title, total_votes desc, nominee_name;
$$;

create or replace function public.get_voter_count()
returns bigint
language sql
security definer
set search_path = public
as $$
  select count(distinct user_id)::bigint from public.votes;
$$;

revoke all on function public.get_vote_results() from public;
revoke all on function public.get_voter_count() from public;
grant execute on function public.get_vote_results() to anon, authenticated;
grant execute on function public.get_voter_count() to anon, authenticated;
