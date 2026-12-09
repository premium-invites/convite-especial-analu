# Validações — 06/12/2026

Executados localmente com sucesso:
- `node tests/test-album-id.mjs`: 15 casos de formato, divergência config/SQL, placeholder e interrupção antes de conectar.
- `node tests/test-album-codecs.mjs`: WebP real, fallback JPEG/PNG e assinatura de bytes.
- `node tests/test-static.mjs`: sintaxe do convite, painel e RSVP.
- `node tests/test-rsvp-v17.mjs`: validação de acompanhantes, edição, compatibilidade legada e relatórios.

O verificador de produção deve falhar no template não preenchido; isso é intencional. Não houve nova migração remota nem upload real nesta revisão do Master. Testar o álbum publicado no celular antes de entregar.
