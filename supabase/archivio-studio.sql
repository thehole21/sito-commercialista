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
