# Atualização 1.8.2 — Navegação inteligente e áudio

Consulte `documentacao/NAVEGACAO-AUDIO-v1.8.2.md`. O Prompt Master vigente é `PROMPT-MASTER-v1.8.2.md`. Não há migração SQL nem alteração nas Edge Functions para esta melhoria.

# Atualização 1.8.1 — RSVP Premium com quantidade configurável

Consulte `documentacao/RSVP-LIMITE-v1.8.1.md`. O padrão segue fixo em 3; modo livre por evento, sincronizado em config e SQL 02/09. SQL 08 e função rsvp-v18 atualizada já aplicados no projeto compartilhado.

# Atualização 1.8 — RSVP Premium

Nova opção comercial com faixa etária do titular e dos acompanhantes. Consulte `documentacao/RSVP-PREMIUM-v1.8.md`. A função `rsvp-v18` é independente da `rsvp` antiga; os eventos anteriores permanecem com coleta desativada.

# PREMIUM INVITES STUDIO — MASTER v1.7.1

Template reutilizável de convite interativo hospedado no **GitHub Pages**, com Supabase compartilhado entre os convites.

**Funcionalidades**: convite com carta/vídeo/música, editor `?editor=1`, botões Liquid Glass ou invisíveis, confirmação por WhatsApp ou RSVP Supabase, 3 acompanhantes por padrão (configurável de 0 a 20), nome e parentesco de cada acompanhante, painel privado por URL exclusiva, downloads Excel/CSV, envio opcional de e-mail com Excel (.xlsx) formatado e álbum digital V6 para **testes**.

## Comece aqui

Leia **`documentacao/CONFIGURAR-NOVO-CONVITE.md`**. Os dados de cada cliente ficam em `config.js`, os dados do álbum em `album/config.js`, o acesso ao RSVP no SQL 02, o e-mail opcional no SQL 03 e o link privado no SQL 04.

**O Master NÃO inclui artes específicas**: substitua os arquivos em `assets/`. O álbum já contém uma moldura modelo (`album/assets/moldura.png`), que deve ser trocada.

## Avisos

- O e-mail automático fica **desativado por padrão**. Para ligá-lo, é necessário um domínio remetente verificado, o serviço Resend e as secrets `RESEND_API_KEY` e `RSVP_EMAIL_FROM`.
- O Excel (.xlsx) enviado por e-mail é gerado da lista real após cada nova confirmação ou alteração. O painel segue permitindo baixar `.xlsx` e `.csv`.
- O link de painel é uma credencial: não o inclua no site público.
- O álbum V6 herdado permite uploads anônimos **somente para testes**; uma versão de produção precisa de controle de acesso, de abusos e moderação. `modoTeste: false` não torna o sistema seguro.
- Um mesmo projeto Supabase pode ser reutilizado, mas **cada cliente deve ter seu próprio `eventoId`**.

**A partir da v1.6**, o anexo automático é um `.xlsx` formatado, não um CSV. A opção `v_excel` em `supabase/sql/03-configurar-notificacoes-email.sql` controla anexos sem interromper o aviso por e-mail. Para projetos já instalados, rode o SQL 05 apenas uma vez e publique a versão nova da função.

## Correção v1.6.1 — JPEG no Safari/iPhone

O SQL `supabase/CRIAR-ALBUM-TESTE.sql` agora permite WebP, JPG e JPEG na imagem com moldura/miniatura e **atualiza** as políticas existentes para o mesmo `eventoId` (sem criar tabelas ou buckets). Utilize exatamente o `eventoId` de `album/config.js`, e execute o SQL uma vez por novo álbum. O sistema de uploads anônimos permanece apropriado **somente para testes**, não para um evento real sem proteção adicional.

## Álbum: correção de compatibilidade v1.6.2

Leia `documentacao/ALBUNS-COMO-USAR-v1.6.2.md`. Use o `album/index.html` e o SQL novos em conjunto. O canvas é validado pelo formato real e os envios usam WebP, JPEG ou PNG sem trocar apenas a extensão. O SQL cria ou atualiza as quatro políticas do evento e alinha os MIME types dos buckets existentes.

## Atualização RSVP 1.7

Leia `documentacao/ATUALIZAR-RSVP-v1.7.md` antes de publicar. O SQL 06 é aditivo e mantém convites antigos em modo legado. Atualize a Edge Function compartilhada só depois do SQL 06. Para novos eventos, o SQL 02 já habilita o limite 3 e identificação obrigatória. O Prompt Master de produção atualizado está em `PROMPT-MASTER-v1.7.1.md`.

## Álbum: prevenção de erro RLS por identificador (1.7.1)

Use `nome-dd-mm-aaaa`, até 35 caracteres ASCII minúsculos, números e hífens simples. Nunca use `/`, espaços ou acentos. Copie o ID exatamente para `v_evento` no SQL. Antes de publicar, execute `node ferramentas/verificar-album.mjs` na raiz do convite. O álbum também bloqueia IDs inválidos antes de criar o cliente Supabase. Leia `documentacao/ALBUNS-IDENTIFICADOR-v1.7.1.md`. Nenhuma nova migração global é necessária para esta correção; o SQL por álbum continua obrigatório. As correções de codecs 1.6.2 e o RSVP 1.7 foram preservados.
