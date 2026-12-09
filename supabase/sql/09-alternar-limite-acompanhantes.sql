-- Para evento PREMIUM já cadastrado. Edite o ID, o booleano e o máximo fixo.
-- true = livre; false = máximo de 0 a 20; max_acompanhantes é ignorado em modo livre.
update public.rsvp_eventos
set permitir_acompanhantes = true,
    sem_limite_acompanhantes = true,
    max_acompanhantes = 3
where evento_id = 'cliente-exemplo-2027' and coletar_faixa_etaria = true
returning evento_id, permitir_acompanhantes, sem_limite_acompanhantes, max_acompanhantes;
-- Para desabilitar acompanhantes: permitir_acompanhantes=false, sem_limite_acompanhantes=false, max_acompanhantes=0.
-- Não apaga confirmações existentes; a regra passa a valer para novas respostas e alterações.
