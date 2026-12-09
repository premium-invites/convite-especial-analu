# Álbum 1.7.1 — evitar falha RLS causada pelo identificador

O álbum da Sthefany tinha `sthefany-29/01/2027` no config, mas o Supabase autorizava `sthefany-29-01-2027`. As barras criavam níveis adicionais de pasta. O Master agora valida o identificador antes de fazer requisições.

## Novo álbum

1. Copie a pasta completa do Master 1.7.1. Em `album/config.js`, defina um ID exclusivo, preferencialmente `nome-dd-mm-aaaa`. Máximo 35 caracteres, apenas a-z, 0-9 e hífens simples separando segmentos. Não use barras, espaços ou acentos. Para álbum existente, preserve o ID válido já cadastrado.
2. Copie o mesmo valor para `v_evento` em `supabase/CRIAR-ALBUM-TESTE.sql`. Não altere as políticas nem crie defaults por cliente. O SQL já verifica o formato e rejeita o ID de exemplo.
3. Na raiz extraída, execute `node ferramentas/verificar-album.mjs` (Node.js 18+). O verificador exige igualdade exata, rejeita o placeholder e retorna erro se algum valor estiver inválido. Sem Node.js, compare os dois valores manualmente. Não publique com erro.
4. Execute o SQL por evento no projeto correto. Não há nova migração global para esta atualização. Não desligue RLS e não torne os originais públicos.
5. Ao editar o config de um álbum já publicado, atualize o sufixo `?v=` da referência de `config.js` no `album/index.html` para invalidar o cache. Publique os arquivos e abra em uma nova aba.
6. Teste o envio e a galeria pelo celular. Confira que original, imagem decorada e miniatura usam, respectivamente, `ID/original/`, `ID/framed/` e `ID/thumbs/`. O verificador local não verifica as políticas remotas nem realiza upload.

## Se aparecer ALBUM-ID ou erro RLS

ALBUM-ID indica um valor inválido ou placeholder no HTML antes de qualquer tentativa de upload. RLS ainda pode acontecer se o SQL não tiver sido executado, se o projeto estiver incorreto ou se o ID válido não corresponder ao cadastrado. Compare os IDs primeiro. Confira as quatro políticas e a configuração dos buckets conforme o guia 1.6.2. Não tente contornar a restrição ampliando permissões.

O fallback WebP/JPEG/PNG e os originais privados do Master 1.6.2 foram mantidos. O RSVP 1.7 não foi alterado. O fluxo de álbum anônimo permanece apropriado somente para testes; uma versão para festas reais precisa de controle de acesso, moderação e proteção contra abusos.
