# RSVP Premium 1.8

## Instalação
1. Projeto novo: execute SQL 01, 06, 07 e 08. Projeto existente: confirme SQL 06 e execute SQL 07 e 08 uma vez, se ainda não aplicados.
2. Publique a função `rsvp-v18` usando `supabase/functions/rsvp-v18/index.ts` e a configuração do pacote. Não substitua `rsvp`.
3. Configure apenas o novo evento usando SQL 02 e `config.js` (mesmo ID, máximo de acompanhantes e flag premium). Ative `usarListaSupabase`.
4. Publique os arquivos do convite, gere o link privado com SQL 04 e faça um teste completo no celular. Notificações continuam opcionais; configure SQL 03 somente se contratado.

## Contratação
- WhatsApp: `usarListaSupabase: false`.
- RSVP básico: seguir `opcao-rsvp-basico/LEIA-ME.md`.
- Premium: `funcao: "rsvp-v18"`, `coletarFaixaEtaria: true` e `coletar_faixa_etaria=true` no banco.

Classificações: criança (0–10), adolescente (11–17), adulto (18+). Titular e acompanhantes respondem individualmente. Só confirmados contam. Coluna Não informada separa registros antigos sem classificação. As fórmulas SUM no Excel recalculam os totais das quatro colunas; não alteram os registros do Supabase. O CSV é uma exportação de dados, não contém fórmulas.

Não alterar eventos vendidos antes da 1.8. Não expor links privados ou secrets em arquivos públicos. O token do navegador não garante unicidade entre aparelhos. Álbum: manter o ID sem barras, verificação config/SQL e demais instruções 1.7.1.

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
