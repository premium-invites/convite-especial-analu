-- RSVP v1.8: execute uma vez, após SQL 01 e 06 (se aplicável).
-- Migração aditiva. Não altera as configurações dos eventos vendidos anteriormente.
begin;
alter table public.rsvp_eventos add column if not exists coletar_faixa_etaria boolean not null default false;
alter table public.rsvp_confirmacoes add column if not exists faixa_etaria text;
do $$ begin
  if not exists (select 1 from pg_constraint where conname='rsvp_faixa_etaria_valida' and conrelid='public.rsvp_confirmacoes'::regclass) then
    alter table public.rsvp_confirmacoes add constraint rsvp_faixa_etaria_valida check (faixa_etaria is null or (presente and faixa_etaria in ('crianca','adolescente','adulto')));
  end if;
end $$;
create or replace function public.rsvp_validar_faixa_etaria() returns trigger language plpgsql security invoker set search_path='' as $$
begin
  if exists(select 1 from public.rsvp_eventos e where e.evento_id=new.evento_id and e.coletar_faixa_etaria) then
    if new.presente then
      if new.faixa_etaria is null or new.faixa_etaria not in ('crianca','adolescente','adulto') then raise exception 'Informe a faixa etária do titular' using errcode='23514'; end if;
      if new.acompanhantes is null or jsonb_typeof(new.acompanhantes)<>'array' then raise exception 'Informe os acompanhantes individualmente' using errcode='23514'; end if;
      if jsonb_array_length(new.acompanhantes)<>new.pessoas-1 or exists(select 1 from jsonb_array_elements(new.acompanhantes) a where coalesce(a->>'faixa_etaria','') not in ('crianca','adolescente','adulto')) then raise exception 'Informe a faixa etária dos acompanhantes' using errcode='23514'; end if;
    else
      new.faixa_etaria:=null;
      new.acompanhantes:='[]'::jsonb;
    end if;
  end if;
  return new;
end $$;
revoke execute on function public.rsvp_validar_faixa_etaria() from public,anon,authenticated;
drop trigger if exists rsvp_validar_faixa_etaria on public.rsvp_confirmacoes;
create trigger rsvp_validar_faixa_etaria before insert or update on public.rsvp_confirmacoes for each row execute function public.rsvp_validar_faixa_etaria();
commit;
