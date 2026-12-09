# RSVP Premium 1.8.1 — limite fixo ou livre por evento

- Padrão para novos Premium: `permitirAcompanhantes: true`, `semLimiteAcompanhantes: false`, `maxAcompanhantes: 3`.
- Livre: `semLimiteAcompanhantes: true`; o número de `maxAcompanhantes` fica salvo, mas não é usado. O formulário oferece Adicionar acompanhante e Remover. Cada acompanhante continua exigindo nome, vínculo e faixa etária.
- Fixo: `semLimiteAcompanhantes: false` e `maxAcompanhantes` inteiro de 0 a 20; o titular não conta como acompanhante.
- Sem acompanhantes: `permitirAcompanhantes: false`, `semLimiteAcompanhantes: false`, `maxAcompanhantes: 0`.
- Banco: refletir essas três opções nas colunas `permitir_acompanhantes`, `sem_limite_acompanhantes` e `max_acompanhantes`, usando SQL 02 para evento novo ou SQL 09 para evento já cadastrado. O servidor prevalece sobre o config.
- Uma única instalação: SQL 08 após SQL 07 e publicação de `rsvp-v18`. No projeto Premium Invites, já foi feita. Não alterar a função `rsvp` nem os eventos antigos. Modalidades Básico e WhatsApp permanecem como antes; o modo livre desta versão é do RSVP Premium.
- Para mudar o modo, sincronizar config.js e SQL e publicar o convite. Não excluir os registros antigos; eventual registro acima do novo limite fica preservado até a pessoa alterar a confirmação.
- Livre significa sem máximo comercial de acompanhantes, não capacidade infinita: requisição limitada a 256 KiB e rate limiting preservado. Em eventos muito grandes, verificar capacidade do navegador, servidor e relatório antes de publicar.
- Manter faixa etária do titular e acompanhantes, painel, exportação e link privado; testar uma resposta e uma alteração pelo celular antes da entrega.
