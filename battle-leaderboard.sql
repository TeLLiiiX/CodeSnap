-- Supabase SQL Editor: Arena-Bestenliste (öffentliches Lesen + Insert für Anon).
-- Nach dem Anlegen in Supabase ggf. RLS für Produktion verschärfen.

create table if not exists public.battle_leaderboard (
  id uuid primary key default gen_random_uuid(),
  player_id text not null,
  display_name text not null,
  score integer not null check (score >= 0),
  room_code text,
  created_at timestamptz not null default now()
);

create index if not exists battle_leaderboard_score_desc on public.battle_leaderboard (score desc, created_at desc);

alter table public.battle_leaderboard enable row level security;

drop policy if exists "battle_lb_select_anon" on public.battle_leaderboard;
create policy "battle_lb_select_anon" on public.battle_leaderboard
  for select using (true);

drop policy if exists "battle_lb_insert_anon" on public.battle_leaderboard;
create policy "battle_lb_insert_anon" on public.battle_leaderboard
  for insert with check (true);

-- Produktion (optional): Policy „battle_lb_insert_anon“ entfernen und Inserts nur per Edge Function
-- mit Service-Role-Key ausführen, damit keine beliebigen Anon-Clients spammen können.
