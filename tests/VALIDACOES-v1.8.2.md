# Validações locais — v1.8.2

Executados com sucesso em Node.js 22:

- `tests/test-navigation-v182.mjs`: navegação na mesma aba, pausa imediata, ocultação e retorno, pausa manual, restauração da tela e da posição da música, reprodução bloqueada, opções configuráveis, nova navegação e modo editor (simulação).
- `tests/test-static.mjs`: sintaxe JavaScript e estrutura do convite, RSVP e painel.
- `tests/test-album-codecs.mjs`, `tests/test-album-id.mjs`: regressão do álbum.
- `tests/test-rsvp-v17.mjs`, `tests/test-rsvp-v18.mjs`: regressão do RSVP, faixas, limites e relatórios.

Não substituem o teste real em Safari/Brave no iPhone e Chrome no Android, inclusive ida e volta dos aplicativos externos. Nenhuma alteração no banco foi necessária.
