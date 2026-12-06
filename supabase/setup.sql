-- Espejo: cuentas. Pegar entero en Supabase > SQL Editor > Run.
create table if not exists public.espejo_datos (
  user_id uuid primary key references auth.users(id) on delete cascade,
  datos jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);
alter table public.espejo_datos enable row level security;
drop policy if exists "propios datos" on public.espejo_datos;
create policy "propios datos" on public.espejo_datos for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public) values ('fotos','fotos',false)
  on conflict (id) do nothing;
drop policy if exists "propias fotos" on storage.objects;
create policy "propias fotos" on storage.objects for all to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
