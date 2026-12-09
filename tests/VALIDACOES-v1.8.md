# Validação v1.8
- Testes locais: `node tests/test-static.mjs`, `node tests/test-rsvp-v17.mjs`, `node tests/test-rsvp-v18.mjs`, `node tests/test-album-id.mjs`, `node tests/test-album-codecs.mjs`.
- Verificação byte a byte dos arquivos do álbum e da Edge Function legada.
- No projeto Supabase Premium Invites: colunas aditivas e função `rsvp-v18` publicadas; eventos Bianca e Geovanna permanecem com flag false; Sthefany flag true. Teste de inserção/recusa em transação revertida: campos etários ausentes bloqueados, registro válido aceito, recusa limpa faixa e acompanhantes.
- Não foi efetuado teste completo do site publicado em celular, nem envio real de e-mail. Validar visualmente e testar exportação/fluxo completo antes da entrega ao cliente.
