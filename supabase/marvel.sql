-- Skema backend marvel.scientaz.id. Diterapkan ke proyek Supabase "Website science"
-- (ref rxfmwgubbmwlyxeefbdk) sebagai migrasi "marvel_backend". File ini sebagai catatan/cadangan.

create table if not exists public.marvel_testimoni (
  id         bigint generated always as identity primary key,
  nama       text not null check (char_length(btrim(nama)) between 2 and 60),
  peran      smallint not null default 0 check (peran between 0 and 5),
  pesan      text not null check (char_length(btrim(pesan)) between 10 and 600),
  bahasa     text not null default 'id' check (bahasa in ('id','en','ar')),
  status     text not null default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  created_at timestamptz not null default now()
);
create index if not exists marvel_testimoni_status_idx on public.marvel_testimoni (status, created_at desc);
alter table public.marvel_testimoni enable row level security;
create policy "marvel testimoni disetujui dibaca publik" on public.marvel_testimoni
  for select to anon, authenticated using (status = 'disetujui');
create policy "marvel testimoni kirim sebagai menunggu" on public.marvel_testimoni
  for insert to anon, authenticated with check (status = 'menunggu');
revoke all on public.marvel_testimoni from anon, authenticated;
grant select (id, nama, peran, pesan, bahasa, created_at) on public.marvel_testimoni to anon, authenticated;
grant insert (nama, peran, pesan, bahasa) on public.marvel_testimoni to anon, authenticated;

-- Rem spam: maks. 20 kiriman per 10 menit.
create or replace function public.marvel_batas_kiriman()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  select count(*) into n from public.marvel_testimoni where created_at > now() - interval '10 minutes';
  if n >= 20 then
    raise exception 'Terlalu banyak kiriman, coba lagi beberapa menit lagi' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function public.marvel_batas_kiriman() from public, anon, authenticated;
create trigger marvel_testimoni_batas before insert on public.marvel_testimoni
  for each row execute function public.marvel_batas_kiriman();

-- ===== Migrasi "marvel_testimoni_media" (Des 2026): testimoni video / rekaman suara =====
-- Catatan: kebijakan insert sekarang "marvel testimoni kirim langsung disetujui" dan trigger
-- testimoni_auto_disetujui (testimoni langsung tampil), dari migrasi testimoni_langsung_disetujui.
create schema if not exists marvel_private;
revoke all on schema marvel_private from public;
grant usage on schema marvel_private to anon, authenticated;

alter table public.marvel_testimoni
  add column if not exists media_path text,
  add column if not exists media_jenis text check (media_jenis in ('video','suara'));
alter table public.marvel_testimoni alter column pesan set default '';
alter table public.marvel_testimoni drop constraint if exists marvel_testimoni_pesan_check;
alter table public.marvel_testimoni add constraint marvel_testimoni_pesan_check check (
  char_length(btrim(pesan)) <= 600 and (char_length(btrim(pesan)) >= 10 or media_path is not null));
alter table public.marvel_testimoni add constraint marvel_testimoni_media_check check (
  (media_path is null and media_jenis is null) or
  (media_path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(mp4|webm|mov|ogg|m4a|mp3|wav|aac)$' and media_jenis is not null));
create unique index if not exists marvel_testimoni_media_uq on public.marvel_testimoni (media_path) where media_path is not null;
grant select (media_path, media_jenis) on public.marvel_testimoni to anon, authenticated;
grant insert (media_path, media_jenis) on public.marvel_testimoni to anon, authenticated;

-- Bucket privat: maks. 15 MB per berkas, 15 unggahan per jam, total 400 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('marvel-media','marvel-media',false,15728640,
  array['video/mp4','video/webm','video/quicktime','audio/webm','audio/ogg','audio/mp4','audio/mpeg','audio/aac','audio/x-m4a','audio/wav'])
on conflict (id) do nothing;

create or replace function marvel_private.boleh_unggah() returns boolean
language sql stable security definer set search_path = '' as $$
  select (select count(*) from storage.objects
           where bucket_id = 'marvel-media' and created_at > now() - interval '1 hour') < 15
     and (select coalesce(sum((metadata->>'size')::bigint), 0) from storage.objects
           where bucket_id = 'marvel-media') < 400 * 1024 * 1024
$$;
create or replace function marvel_private.media_tampil(p_name text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.marvel_testimoni where media_path = p_name and status = 'disetujui')
$$;
create or replace function marvel_private.cek_media() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.media_path is not null and not exists (
      select 1 from storage.objects where bucket_id = 'marvel-media' and name = new.media_path) then
    raise exception 'Berkas media tidak ditemukan' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function marvel_private.boleh_unggah(), marvel_private.media_tampil(text), marvel_private.cek_media() from public;
grant execute on function marvel_private.boleh_unggah(), marvel_private.media_tampil(text) to anon, authenticated;
create trigger marvel_testimoni_cek_media before insert on public.marvel_testimoni
  for each row execute function marvel_private.cek_media();

create policy "marvel media unggah" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'marvel-media'
    and name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(mp4|webm|mov|ogg|m4a|mp3|wav|aac)$'
    and marvel_private.boleh_unggah());
create policy "marvel media tampil dibaca" on storage.objects for select to anon, authenticated
  using (bucket_id = 'marvel-media' and marvel_private.media_tampil(name));
