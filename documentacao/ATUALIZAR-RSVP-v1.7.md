# Atualização RSVP 1.7 — Premium Invites Studio

## Instalação única no Supabase compartilhado
1. Faça backup do banco e guarde a versão da Edge Function em produção.
2. No SQL Editor do projeto existente v1.6.2, execute `supabase/sql/06-atualizar-rsvp-v17.sql` uma vez (reexecutável). Para instalação nova, use SQL 01, que já inclui a migração. Não execute SQL 02 com o ID de exemplo sem editar.
3. Publique **o arquivo inteiro** `supabase/functions/rsvp/index.ts` como a função `rsvp`. Mantenha Verify JWT desativado conforme a instalação anterior, pois a função valida o token do convidado e a autorização do painel. Não divulgue secrets.
4. Teste primeiro um evento fictício: SQL 02 com ID exclusivo, limite 3, flags true, `config.js` correspondente. Gere o link de painel via SQL 04. Confira as ações consultar, registrar, alterar e listar, inclusive em um convite antigo. Não ative e-mail real durante testes.
5. Teste 0, 1, 2 e 3 acompanhantes; campos em branco; parentesco inválido; envio manipulado com 4 acompanhantes; editar nome/parentesco sem mudar a quantidade; trocar para Não (total zero); editar novamente; Excel/CSV e anexo opcional; busca pelo acompanhante. Valide em iPhone e Android.

## Todo novo convite com RSVP
- Copie o ZIP, edite `config.js`, habilite `usarListaSupabase` apenas se contratado.
- Edite SQL 02 com o ID real; os padrões são `true,true,3,true,true` para permitir alteração, permitir acompanhantes, limite, nome e parentesco (além de `ativo=true`). O servidor é a autoridade.
- Em `config.js`, dentro de `confirmacao`, use:
  ```js
  permitirAcompanhantes: true,
  maxAcompanhantes: 3,
  exigirNomeAcompanhantes: true,
  exigirParentescoAcompanhantes: true
  ```
- Publique os arquivos do novo convite. SQL 03 e 04 continuam opcionais conforme os recursos contratados.
- Para outro limite, altere SQL 02 e config.js juntos. Zero ou `permitirAcompanhantes:false` implica apenas o titular. Máximo técnico: 20; padrão comercial: 3.

## Convites anteriores
A migração adiciona campos, não apaga registros, não muda os limites anteriores e deixa as flags de obrigatoriedade antigas em false. A função aceita requisições legadas sem array nesses eventos. Os acompanhantes antigos sem nomes aparecem como "Nome não informado" e "Vínculo não informado" (sem inventar dados). Um convidado pode preencher esses campos ao editar usando a página 1.7. Se desejar converter um evento existente, primeiro avalie confirmações que já excedam 3 e combine a transição com a cliente. Atualize `rsvp.js`, `rsvp.css`, `painel-confirmacoes.html` e `config.js`; só depois ajuste as regras do evento no SQL 02 para evitar quebrar clientes antigos. Preserve as artes, links, identificadores e credenciais. O novo formulário limita a quantidade na edição; confirme com o convidado caso uma redução seja necessária. Não altere todos os eventos indiscriminadamente.

## Limitação de identidade
O token por evento e navegador impede novo cadastro nesse mesmo navegador; não impede a mesma pessoa de usar dois aparelhos ou limpar os dados. Para impor o limite por identidade de forma rigorosa, use convites individuais com código único por titular, recurso não implementado nesta versão. O limite de 3 é garantido por confirmação pelo servidor.

## Privacidade e álbum
A lista continua privada por link exclusivo ou autenticação autorizada. Nunca publique nomes, tokens ou service_role. As exportações incluem dados pessoais: entregue apenas a pessoas autorizadas. A estrutura de álbum permanece exatamente a v1.6.2; uploads anônimos continuam destinados a testes, não a produção desprotegida.

## Reversão
Se houver erro após o deploy, restaure a Edge Function anterior e os arquivos do convite anteriores. A migração aditiva pode permanecer; não apague a coluna de acompanhantes. Atenção: a versão antiga não conhece os novos dados, portanto evite aceitar alterações de registros identificados enquanto ela estiver em uso. Faça backup antes da implantação.
