-- Word Garden: family link sync (no login)
-- Safe to run more than once. Paste the whole file.

-- A table with another layout is rebuilt only when empty.
do $$
declare
  has_rows boolean;
  ok boolean;
  t constant text := 'public.jiyu_word_garden';
begin
  if to_regclass(t) is null then
    return;
  end if;
  select count(*) = 8 and bool_and(
      (c.column_name::text, c.data_type::text) in (
        ('family_id', 'uuid'),
        ('kind', 'text'),
        ('item_id', 'text'),
        ('data', 'jsonb'),
        ('deleted', 'boolean'),
        ('changed_at', 'bigint'),
        ('device_id', 'text'),
        ('updated_at', 'timestamp with time zone')
      ))
    into ok
    from information_schema.columns c
    where c.table_schema = 'public'
      and c.table_name = 'jiyu_word_garden';
  ok := ok
    and exists (
      select 1 from pg_constraint k
      where k.conrelid = to_regclass(t)
        and k.contype = 'p'
        and pg_get_constraintdef(k.oid)
          = 'PRIMARY KEY (family_id, kind, item_id)')
    and exists (
      select 1 from pg_constraint k
      where k.conrelid = to_regclass(t)
        and k.contype = 'c'
        and k.conname = 'jiyu_word_garden_kind_check');
  if ok then
    return;
  end if;
  execute 'select exists (select 1 from ' || t || ')'
    into has_rows;
  if has_rows then
    raise exception 'STOPPED: jiyu_word_garden has data';
  end if;
  execute 'drop table ' || t;
end
$$;

-- The secret family code. Browsers cannot read this table.
create table if not exists public.jiyu_word_garden_family (
  id uuid primary key default gen_random_uuid(),
  code text not null unique
    check (code ~ '^[0-9a-f]{40}$'),
  created_at timestamptz not null default now()
);

insert into public.jiyu_word_garden_family (code)
select left(replace(
  gen_random_uuid()::text || gen_random_uuid()::text,
  '-', ''), 40)
where not exists (
  select 1 from public.jiyu_word_garden_family);

-- One row per word, finished adventure, or saved game.
create table if not exists public.jiyu_word_garden (
  family_id uuid not null
    references public.jiyu_word_garden_family (id),
  kind text not null
    check (kind in ('progress', 'history', 'custom',
                    'edit', 'settings', 'game')),
  item_id text not null
    check (char_length(item_id) between 1 and 200),
  data jsonb,
  deleted boolean not null default false,
  changed_at bigint not null check (changed_at >= 0),
  device_id text not null default ''
    check (char_length(device_id) <= 100),
  updated_at timestamptz not null default now(),
  primary key (family_id, kind, item_id),
  check (octet_length(data::text) <= 4000000)
);

create index if not exists jiyu_word_garden_pull_index
  on public.jiyu_word_garden (family_id, updated_at);

-- Older changes never replace newer ones.
-- A fast device clock is limited to the server time.
create or replace function public.jiyu_word_garden_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  server_ms bigint;
begin
  server_ms := floor(
    extract(epoch from clock_timestamp()) * 1000)::bigint;
  new.changed_at := least(new.changed_at, server_ms);
  if tg_op = 'UPDATE' then
    if new.changed_at < old.changed_at then
      return null;
    end if;
  end if;
  new.updated_at := clock_timestamp();
  return new;
end
$$;

drop trigger if exists jiyu_word_garden_guard
  on public.jiyu_word_garden;

create trigger jiyu_word_garden_guard
  before insert or update on public.jiyu_word_garden
  for each row
  execute function public.jiyu_word_garden_guard();

-- Nobody can open the tables directly from a browser.
alter table public.jiyu_word_garden_family
  enable row level security;

alter table public.jiyu_word_garden
  enable row level security;

revoke all on table public.jiyu_word_garden_family
  from public, anon, authenticated;

revoke all on table public.jiyu_word_garden
  from public, anon, authenticated;

-- Reading needs the family code.
create or replace function public.jiyu_word_garden_pull(
  p_code text,
  p_since timestamptz default null,
  p_heads boolean default false,
  p_skip integer default 0
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_family uuid;
  v_rows jsonb;
begin
  select f.id into v_family
    from public.jiyu_word_garden_family f
    where f.code = p_code;
  if v_family is null then
    raise sqlstate 'PT403'
      using message = 'unknown family link';
  end if;
  select coalesce(jsonb_agg(page.item), '[]'::jsonb)
    into v_rows
    from (
      select jsonb_build_object(
          'kind', g.kind,
          'item_id', g.item_id,
          'changed_at', g.changed_at,
          'updated_at', g.updated_at)
        || case when p_heads then '{}'::jsonb
          else jsonb_build_object(
            'data', g.data,
            'deleted', g.deleted,
            'device_id', g.device_id)
          end as item
      from public.jiyu_word_garden g
      where g.family_id = v_family
        and (p_since is null or g.updated_at >= p_since)
      order by g.kind, g.item_id
      limit 500
      offset greatest(p_skip, 0)
    ) page;
  return jsonb_build_object(
    'family', v_family,
    'rows', v_rows);
end
$$;

-- Saving needs the family code. Nothing can be erased.
create or replace function public.jiyu_word_garden_push(
  p_code text,
  p_items jsonb
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_family uuid;
  v_saved jsonb;
begin
  select f.id into v_family
    from public.jiyu_word_garden_family f
    where f.code = p_code;
  if v_family is null then
    raise sqlstate 'PT403'
      using message = 'unknown family link';
  end if;
  if jsonb_typeof(p_items) is distinct from 'array' then
    raise sqlstate 'PT400'
      using message = 'items must be a list';
  end if;
  if jsonb_array_length(p_items) > 500 then
    raise sqlstate 'PT400'
      using message = 'too many items';
  end if;
  with saved as (
    insert into public.jiyu_word_garden as g (
      family_id, kind, item_id, data,
      deleted, changed_at, device_id)
    select
      v_family, r.kind, r.item_id, r.data,
      coalesce(r.deleted, false),
      r.changed_at,
      coalesce(r.device_id, '')
    from jsonb_to_recordset(p_items) as r (
      kind text,
      item_id text,
      data jsonb,
      deleted boolean,
      changed_at bigint,
      device_id text)
    on conflict (family_id, kind, item_id) do update set
      data = excluded.data,
      deleted = excluded.deleted,
      changed_at = excluded.changed_at,
      device_id = excluded.device_id
    returning g.kind, g.item_id, g.changed_at
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'kind', s.kind,
      'item_id', s.item_id,
      'changed_at', s.changed_at)), '[]'::jsonb)
    into v_saved
    from saved s;
  return v_saved;
end
$$;

-- Keeps the free project awake. Does not read any records.
create or replace function public.jiyu_word_garden_ping()
returns text
language sql
stable
set search_path = ''
as $$ select 'ok'::text $$;

revoke all on function public.jiyu_word_garden_guard()
  from public, anon, authenticated;

revoke all on function public.jiyu_word_garden_pull(
  text, timestamptz, boolean, integer)
  from public, anon, authenticated;

revoke all on function public.jiyu_word_garden_push(
  text, jsonb)
  from public, anon, authenticated;

revoke all on function public.jiyu_word_garden_ping()
  from public, anon, authenticated;

grant execute on function public.jiyu_word_garden_pull(
  text, timestamptz, boolean, integer)
  to anon;

grant execute on function public.jiyu_word_garden_push(
  text, jsonb)
  to anon;

grant execute on function public.jiyu_word_garden_ping()
  to anon;

notify pgrst, 'reload schema';

-- This is the private family link. Share it with family only.
select
  'https://kdkyu86.github.io/jiyu-word-garden/#family='
  || code as family_link
from public.jiyu_word_garden_family
order by created_at
limit 1;
