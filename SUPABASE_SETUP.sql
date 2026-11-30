-- ============================================================================
-- SCRIPT SQL PARA SUPABASE (Copia y pega esto en el "SQL Editor" de Supabase)
-- ============================================================================

-- 1. Crear tabla de productos
create table if not exists public.products (
  id text primary key,
  name text not null,
  price numeric not null default 0,
  brand text default '',
  section text default 'OTROS',
  category text default 'accessories',
  out_of_stock boolean default false,
  image_url text default '',
  deleted boolean default false,
  updated_at timestamptz default now()
);

-- 2. Habilitar permisos de lectura y edición desde el panel Admin
alter table public.products enable row level security;

create policy "Permitir lectura publica del catalogo"
  on public.products for select
  using (true);

create policy "Permitir insertar y actualizar desde la web"
  on public.products for all
  using (true)
  with check (true);

-- 3. Crear Bucket público para las fotos reales de los productos
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Fotos publicas para todos"
  on storage.objects for select
  using ( bucket_id = 'product-images' );

create policy "Subir fotos desde el admin"
  on storage.objects for insert
  with check ( bucket_id = 'product-images' );

create policy "Actualizar fotos desde el admin"
  on storage.objects for update
  using ( bucket_id = 'product-images' );
