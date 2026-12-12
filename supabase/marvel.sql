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
