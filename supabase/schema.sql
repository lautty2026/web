-- Esquema de base de datos para "El Camino"
-- Corré esto en el SQL Editor de tu proyecto de Supabase.

create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  player_name text not null,
  nationality text not null,
  position text not null,
  seasons int not null,
  goals int not null default 0,
  assists int not null default 0,
  peak_overall int not null default 0,
  peak_market_value int not null default 0,
  titles int not null default 0,
  final_club text not null,
  is_daily_run boolean not null default false,
  seed text,
  full_state jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.careers enable row level security;

-- Cualquiera puede leer para armar el ranking público.
create policy "Las carreras son públicas para lectura"
  on public.careers for select
  using (true);

-- Sólo el dueño (si está logueado) puede insertar a su nombre;
-- también se permite insertar sin user_id para partidas anónimas.
create policy "Insertar la propia carrera"
  on public.careers for insert
  with check (user_id is null or auth.uid() = user_id);

create index if not exists careers_goals_idx on public.careers (goals desc);
create index if not exists careers_market_value_idx on public.careers (peak_market_value desc);
create index if not exists careers_created_at_idx on public.careers (created_at desc);
