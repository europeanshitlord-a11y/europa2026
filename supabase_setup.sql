-- ═══════════════════════════════════════════════════════════════════════
--  EUROPA 2026 — SETUP COMPLETO DE SUPABASE (script maestro)
--  Consolida TODOS los scripts corridos hasta ahora en uno solo.
--  100% idempotente: seguro de correr en un proyecto vacío o uno ya poblado.
--  No borra datos: usa "if not exists", "add column if not exists",
--  "drop policy if exists" antes de cada policy, y "on conflict" en el bucket.
-- ═══════════════════════════════════════════════════════════════════════

-- ────────────────────────────────────────────────────────────
--  1) TABLAS DE LA APP
-- ────────────────────────────────────────────────────────────

-- Tachados (check de lugares vistos)
create table if not exists tachados (
  id         text      primary key,
  done       boolean   default false,
  updated_at timestamp default now()
);

-- Notas por día del itinerario
create table if not exists notas (
  dia        integer   primary key,
  nota       text,
  updated_at timestamp default now()
);

-- Gastos (con soporte Tricount + moneda + liquidación)
create table if not exists gastos (
  id          bigserial primary key,
  descripcion text,
  monto       numeric,
  moneda      text      default 'EUR',
  categoria   text,
  dia         integer   default 0,
  pagado_por  text      default 'Seba',
  compartido  boolean   default true,
  liquidado   boolean   default false,
  created_at  timestamp default now()
);
-- Migración segura de columnas (por si la tabla ya existe con schema viejo)
alter table gastos add column if not exists moneda      text    default 'EUR';
alter table gastos add column if not exists pagado_por  text    default 'Seba';
alter table gastos add column if not exists compartido  boolean default true;
alter table gastos add column if not exists liquidado   boolean default false;

-- Equipaje
create table if not exists equipaje (
  id        bigserial primary key,
  item      text,
  categoria text,
  done      boolean default false
);

-- Notas por lugar (comentarios rápidos en cada punto)
create table if not exists lugar_notas (
  id         text      primary key,
  texto      text,
  updated_at timestamp default now()
);

-- Lugares custom agregados por el usuario
create table if not exists lugares_custom (
  id         bigserial primary key,
  dia        int,
  nombre     text,
  tipo       text,
  created_at timestamp default now()
);

-- Lugares borrados (marca de "no mostrar" sobre los del itinerario base)
create table if not exists lugares_borrados (
  id         text      primary key,
  created_at timestamp default now()
);

-- Fechas custom (para editar fecha/día de semana de un día)
create table if not exists fechas_custom (
  id         int       primary key,
  fecha      text,
  dia_semana text,
  updated_at timestamp default now()
);

-- Reservas (con adjuntos)
create table if not exists reservas (
  id          bigserial primary key,
  tipo        text,
  nombre      text,
  ciudad      text,
  fecha1      text,
  fecha2      text,
  origen      text,
  destino     text,
  medio       text,
  horario     text,
  precio      text,
  notas       text,
  fecha_orden text,
  created_at  timestamp default now()
);
-- Columnas de adjunto (por si la tabla ya existía sin ellas)
alter table reservas add column if not exists archivo_url    text;
alter table reservas add column if not exists archivo_nombre text;
alter table reservas add column if not exists archivo_tipo   text;

-- Orden de lugares por día (drag & drop)
create table if not exists lugares_orden (
  dia        int       primary key,
  orden      jsonb     default '[]'::jsonb,
  updated_at timestamp default now()
);

-- Presupuesto global del viaje (fila única, id = 1)
create table if not exists presupuesto (
  id             int       primary key default 1,
  monto_estimado numeric   default 3500,
  moneda         text      default 'EUR',
  updated_at     timestamp default now()
);

-- ────────────────────────────────────────────────────────────
--  2) ROW LEVEL SECURITY (RLS) en todas las tablas
-- ────────────────────────────────────────────────────────────
alter table tachados         enable row level security;
alter table notas            enable row level security;
alter table gastos           enable row level security;
alter table equipaje         enable row level security;
alter table lugar_notas      enable row level security;
alter table lugares_custom   enable row level security;
alter table lugares_borrados enable row level security;
alter table fechas_custom    enable row level security;
alter table reservas         enable row level security;
alter table lugares_orden    enable row level security;
alter table presupuesto      enable row level security;

-- ────────────────────────────────────────────────────────────
--  3) POLICIES abiertas (idempotentes: drop + create)
-- ────────────────────────────────────────────────────────────
drop policy if exists "public_all" on tachados;
create policy "public_all" on tachados for all using (true) with check (true);

drop policy if exists "public_all" on notas;
create policy "public_all" on notas for all using (true) with check (true);

drop policy if exists "public_all" on gastos;
create policy "public_all" on gastos for all using (true) with check (true);

drop policy if exists "public_all" on equipaje;
create policy "public_all" on equipaje for all using (true) with check (true);

drop policy if exists "public_all" on lugar_notas;
create policy "public_all" on lugar_notas for all using (true) with check (true);

drop policy if exists "public_all" on lugares_custom;
create policy "public_all" on lugares_custom for all using (true) with check (true);

drop policy if exists "public_all" on lugares_borrados;
create policy "public_all" on lugares_borrados for all using (true) with check (true);

drop policy if exists "public_all" on fechas_custom;
create policy "public_all" on fechas_custom for all using (true) with check (true);

drop policy if exists "public_all" on reservas;
create policy "public_all" on reservas for all using (true) with check (true);

drop policy if exists "public_all" on lugares_orden;
create policy "public_all" on lugares_orden for all using (true) with check (true);

drop policy if exists "public_all" on presupuesto;
create policy "public_all" on presupuesto for all using (true) with check (true);

-- ────────────────────────────────────────────────────────────
--  4) GRANTS al rol anónimo (necesario para el sync entre celus)
-- ────────────────────────────────────────────────────────────
grant select, insert, update, delete on
  tachados, notas, gastos, equipaje,
  lugar_notas, lugares_custom, lugares_borrados,
  fechas_custom, reservas, lugares_orden, presupuesto
to anon;

-- Grants para las secuencias auto-increment (bigserial)
grant usage on sequence gastos_id_seq          to anon;
grant usage on sequence equipaje_id_seq        to anon;
grant usage on sequence lugares_custom_id_seq  to anon;
grant usage on sequence reservas_id_seq        to anon;

-- ────────────────────────────────────────────────────────────
--  5) STORAGE — bucket para adjuntos de reservas (PDF/imgs)
-- ────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('reservas-archivos', 'reservas-archivos', true)
on conflict (id) do update set public = true;

drop policy if exists "reservas_public_upload" on storage.objects;
drop policy if exists "reservas_public_read"   on storage.objects;
drop policy if exists "reservas_public_update" on storage.objects;
drop policy if exists "reservas_public_delete" on storage.objects;

create policy "reservas_public_upload" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'reservas-archivos');

create policy "reservas_public_read" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'reservas-archivos');

create policy "reservas_public_update" on storage.objects
  for update to anon, authenticated
  using (bucket_id = 'reservas-archivos')
  with check (bucket_id = 'reservas-archivos');

create policy "reservas_public_delete" on storage.objects
  for delete to anon, authenticated
  using (bucket_id = 'reservas-archivos');

-- ────────────────────────────────────────────────────────────
--  6) VERIFICACIÓN (opcional): deberían aparecer 11 tablas + bucket
-- ────────────────────────────────────────────────────────────
select 'tablas' as tipo, count(*) as total
from information_schema.tables
where table_schema = 'public'
  and table_name in (
    'tachados','notas','gastos','equipaje','lugar_notas',
    'lugares_custom','lugares_borrados','fechas_custom',
    'reservas','lugares_orden','presupuesto'
  )
union all
select 'buckets' as tipo, count(*) as total
from storage.buckets where id = 'reservas-archivos';
-- Debería devolver: tablas=11, buckets=1
