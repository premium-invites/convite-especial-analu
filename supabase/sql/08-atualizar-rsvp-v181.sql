-- Migração única (após SQL 01, 06 e 07), idempotente. Já aplicada no projeto Premium Invites.
begin;
alter table public.rsvp_eventos add column if not exists sem_limite_acompanhantes boolean not null default false;
alter table public.rsvp_eventos drop constraint if exists rsvp_sem_limite_sthefany;
alter table public.rsvp_confirmacoes drop constraint if exists rsvp_confirmacoes_pessoas_check;
alter table public.rsvp_confirmacoes add constraint rsvp_confirmacoes_pessoas_check check (pessoas>=0);
create or replace function public.rsvp_validar_limite_acompanhantes() returns trigger language plpgsql security invoker set search_path='' as $$
begin
  if new.pessoas>21 and not exists(select 1 from public.rsvp_eventos e where e.evento_id=new.evento_id and e.permitir_acompanhantes and e.sem_limite_acompanhantes) then
    raise exception 'Quantidade de acompanhantes não permitida' using errcode='23514';
  end if;
  return new;
end $$;
revoke execute on function public.rsvp_validar_limite_acompanhantes() from public,anon,authenticated;
drop trigger if exists rsvp_validar_limite_acompanhantes on public.rsvp_confirmacoes;
create trigger rsvp_validar_limite_acompanhantes before insert or update on public.rsvp_confirmacoes for each row execute function public.rsvp_validar_limite_acompanhantes();
commit;
