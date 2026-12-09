# Validações locais v1.7
- `node tests/test-static.mjs`: OK (config, scripts, integração, sintaxe).
- `node tests/test-album-codecs.mjs`: OK (WebP real, fallback JPEG/PNG, assinaturas).
- `node tests/test-rsvp-v17.mjs`: OK (transpilação TypeScript e testes unitários da validação e linhas individuais; TypeScript local/global necessário).
- Arquivos `album/`, SQL de álbum e `index.html`: comparados byte a byte com o ZIP original v1.6.2, idênticos.
- Pendente: executar migração em ambiente Supabase, implantar função e testar HTTP, banco, painel, Excel real, e-mail e dispositivos. Nenhum dado de produção modificado.
