# Fotos de álbuns V6: Safari/iPhone — revisão 1.6.2

Use agora o passo a passo em **ALBUNS-COMO-USAR-v1.6.2.md**. A correção completa precisa do `album/index.html` atualizado **e** do SQL. Executar somente o SQL não corrige uma página que continua enviando PNG com nome de WebP.

Se aparecer `new row violates row-level security policy`, verifique nos logs qual bucket e caminho foram recusados. O Safari pode gerar uma imagem JPEG (.jpg) quando não produz WebP.

## Corrigir um álbum existente

1. Abra `album/config.js` no repositório e copie o valor exato de `eventoId`.
2. Abra `supabase/CRIAR-ALBUM-TESTE.sql` do Master v1.6.1.
3. Substitua somente `v_evento := 'cliente-exemplo-2027'` pelo eventoId copiado.
4. No Supabase SQL Editor, execute o script. Ele cria ou atualiza as políticas de teste do evento sem mexer nas outras festas.
5. Reabra o álbum no iPhone e tente publicar novamente.

**Não altere o nome da política manualmente.** O SQL usa `replace(v_evento,'-','_')` e `format('%I')` para escapar os identificadores.

**Segurança:** este SQL depende de políticas anônimas para TESTES. Convites distribuídos ao público precisam de controles de autenticação/autorização, limite de taxa, validação de tamanho/tipo de imagem e moderação adequados. Não desative RLS.
