-- RSVP 1.7 — migração aditiva, execute antes de publicar a nova Edge Function.
-- NULL indica confirmação legada sem identificação. Nenhum registro é excluído.
begin;
alter table public.rsvp_eventos add column if not exists exigir_nome_acompanhantes boolean not null default false;
alter table public.rsvp_eventos add column if not exists exigir_parentesco_acompanhantes boolean not null default false;
alter table public.rsvp_confirmacoes add column if not exists acompanhantes jsonb;
do $$ begin
  if not exists (select 1 from pg_constraint where conname='rsvp_acompanhantes_consistentes' and conrelid='public.rsvp_confirmacoes'::regclass) then
    alter table public.rsvp_confirmacoes add constraint rsvp_acompanhantes_consistentes check (
      acompanhantes is null or case when jsonb_typeof(acompanhantes) = 'array'
      then jsonb_array_length(acompanhantes) = greatest(pessoas - 1, 0) else false end
    );
  end if;
end $$;
-- As tabelas continuam privadas, com RLS e privilégios da instalação original.
commit;
