begin;
create table public.profili (
 id uuid primary key references auth.users(id) on delete cascade,
 nome text not null,
 codice text unique not null,
 direzione boolean not null default false
);
alter table public.profili enable row level security;
revoke all on public.profili from anon, authenticated;
grant select on public.profili to authenticated;
create function public.is_direzione() returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.profili where id=auth.uid() and direzione) $$;
revoke all on function public.is_direzione() from public, anon;
grant execute on function public.is_direzione() to authenticated;
create policy profili_lettura on public.profili for select to authenticated
using (id=auth.uid() or public.is_direzione());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('documenti','documenti',false,10485760,array['application/pdf','image/png','image/jpeg']);
create policy documenti_lettura on storage.objects for select to authenticated
using (bucket_id='documenti' and (public.is_direzione() or
 exists(select 1 from public.profili p where p.id=auth.uid() and p.id::text=(storage.foldername(name))[1])));
create policy documenti_inserimento on storage.objects for insert to authenticated
with check (bucket_id='documenti' and public.is_direzione()
 and exists(select 1 from public.profili p where not p.direzione and p.id::text=(storage.foldername(name))[1])
 and array_length(storage.foldername(name),1)=2
 and (storage.foldername(name))[2] in ('revisione','redditi','bilanci','versamenti','iva','personale','societa','altro')
 and lower(storage.extension(name)) in ('pdf','png','jpeg','jpg'));
commit;
-- Creare gli utenti da Authentication, poi inserire una riga per ciascun ID.
-- insert into public.profili(id,nome,codice,direzione) values ('UUID','Nome','CLI001',false);
-- Per la direzione utilizzare true e un codice univoco.
-- La lettura dello spazio studio e' gia' riservata alla direzione:
-- il prefisso "studio" non puo' corrispondere a un UUID cliente.
begin;
drop policy if exists studio_inserimento on storage.objects;
create policy studio_inserimento on storage.objects for insert to authenticated
with check (
 bucket_id='documenti' and public.is_direzione()
 and array_length(storage.foldername(name),1)=2
 and (storage.foldername(name))[1]='studio'
 and (storage.foldername(name))[2] in ('amministrazione','contratti','fatture','personale','verbali','procedure','altro')
 and lower(storage.extension(name)) in ('pdf','png','jpeg','jpg')
);
commit;
