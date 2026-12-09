# v1.8.2 — Navegação inteligente e áudio

- Links de saída na mesma aba por padrão, com configuração opcional.
- Pausa automática ao sair/ocultar, retomada condicionada à visibilidade e preferência do usuário.
- Restauração do estado da página pelo histórico, fallback de sessão e tratamento de autoplay bloqueado.
- Nenhuma alteração no RSVP, Supabase, álbum, artes ou editor.

# 1.8.1

- RSVP Premium: escolha livre ou fixa por evento; validação no servidor e no banco.
- SQL 08 (migração) e 09 (alteração de evento), botões de adicionar/remover, cache atualizado.
- RSVP legado e álbum preservados.

# Atualização 1.8 — RSVP Premium

Nova opção comercial com faixa etária do titular e dos acompanhantes. Consulte `documentacao/RSVP-PREMIUM-v1.8.md`. A função `rsvp-v18` é independente da `rsvp` antiga; os eventos anteriores permanecem com coleta desativada.

# 1.7.1 — 06/12/2026

- Álbum: validação de eventoId antes de conectar ao Supabase (até 35 caracteres, letras minúsculas ASCII, números e hífens; rejeita exemplo e barras).
- Verificador local de igualdade exata entre config e SQL; documentação e Prompt Master atualizados.
- Cache do config versionado; regras SQL existentes preservadas, sem relaxar RLS.
- RSVP 1.7 e codecs de álbum 1.6.2 preservados.

# 1.7 — 04/12/2026

- RSVP: padrão de 3 acompanhantes adicionais, configurável de 0 a 20, com nome e parentesco.
- Formulário dinâmico, edição, validação no servidor, total calculado pelo servidor e consulta da política do evento.
- Migração SQL 06 não destrutiva; confirmações antigas permanecem sem nomes inventados.
- Painel, CSV e Excel (inclusive anexo por e-mail) identificam cada acompanhante e titular.
- Mantidas as correções de álbum v1.6.2; nenhuma alteração nos arquivos do álbum.
- Testes locais; publicação/validação real do RSVP 1.7 ainda pendentes.

# 1.6.2 — 04/12/2026

- Correção completa do álbum: assinatura real dos bytes, fallback JPEG/PNG, extensão e MIME coerentes, compartilhamento e miniaturas.
- SQL repetível para as quatro políticas e MIME types dos buckets existentes; sem defaults específicos de cliente.
- Guia de novos álbuns, SQL para os nove eventos já identificados e teste automatizado de codecs.
- Oito testes reais de upload com permissões anônimas, objetos de verificação removidos ao terminar.

# Changelog — Premium Invites Studio

## v1.6.1 — Compatibilidade de álbuns com iPhone
- SQL de álbum V6 aceita WebP, JPG e JPEG para fotos com moldura e miniaturas; mantém originais intactos.
- Atualiza políticas existentes ao reexecutar, corrigindo o defeito de ignorar políticas antigas.
- Identificadores de política escapados adequadamente por `format('%I')`, evitando erros com nomes de evento com hífens.
- Mantém RLS e as restrições por evento/bucket. Permissões anônimas são apenas para testes.


## v1.6 — Exportação profissional global
- Padrão de exportação `.xlsx` formatado no painel privado e nas notificações automáticas de todos os eventos.
- Anexo CSV substituído por Excel verdadeiro no e-mail, legível no iPhone, Excel e Google Sheets.
- Resumo de presença, acompanhantes, total de pessoas, cores elegantes e datas brasileiras.
- Controle privado `anexar_lista_excel` (`true`/`false`) por evento; SQL 05 migra a escolha da v1.5.
- CSV continua disponível somente como exportação técnica alternativa.

## v1.5 — Acompanhantes, painel e notificações
- Novo campo de RSVP: 0 a 20 acompanhantes adicionais (1 a 21 pessoas por confirmação).
- Painel exclusivo por URL com token aleatório e hash salvo no Supabase, sem login por e-mail para a cliente.
- Painel e exportações separados em Acompanhantes / Total de Pessoas.
- E-mail opcional por evento, com campo `v_ativo := true/false` no SQL 03; corpo do e-mail com atualização e Excel (.xlsx) formatado anexo quando habilitado.
- Secrets de envio no Supabase, sem credenciais privadas no frontend; envio em segundo plano para não atrapalhar o convidado.
- SQL 04 para link privado por cliente (rotacionar chave revoga link antigo).
- Master inclui álbum V6 para testes, preview WhatsApp via Jekyll, áudio acionado no primeiro toque e instruções para novos convites.

## v1.4.1
- RSVP com lista, controle de duplicações por navegador e correção de áudio iPhone.
