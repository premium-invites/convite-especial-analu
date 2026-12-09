# Navegação e áudio — v1.8.2

Use o bloco `navegacao` no `config.js` para definir os comportamentos. Valores padrão: links na mesma aba, pausa automática, retomada quando possível, restauração de estado, sem repetir animação. A configuração `retomarMusicaAoVoltar: false` mantém a música pausada e oferece retomada por toque. Pausar manualmente tem precedência. `repetirAnimacaoAoVoltar: true` impede restaurar após recarga; não força repetição quando a página permaneceu em memória.

## Atualização de convites existentes

1. Faça backup do `index.html` e `config.js`. Não substitua o index personalizado inteiro se houver recursos exclusivos (ex.: dois Pix). Aplique as alterações localizadas em `openURL`, no bloco de música e na inicialização.
2. Adicione o bloco `navegacao` do config mestre ao config da cliente. Preserve URLs e RSVP. Atualize a referência de cache do config para `?v=182`.
3. Publique e confira o GitHub Pages. Não execute SQL nem altere o Supabase.

## Testes de entrega

- Abrir carta; música e vídeo no primeiro toque; pular vídeo.
- Abrir WhatsApp e Maps: sem nova aba criada pelo convite, áudio para antes da saída. Voltar pelo sistema ou navegador; tela anterior restaurada.
- Trocar de app/aba, bloquear tela e retornar. Música retoma quando permitido; se não, opção de toque.
- Pausar manualmente, sair e retornar: não deve reiniciar.
- Voltar de uma navegação que recarregou a página: não repetir a carta/vídeo por padrão. Nova entrada do histórico deve abrir normalmente.
- Testar RSVP interno, presentes, dress code, álbum, Pix e editor; usar iPhone/Brave/Safari e Android/Chrome reais.

Limite: aplicações externas e o navegador controlam a própria navegação, bloqueios de autoplay e eventuais abas próprias. O convite não pode garantir retorno automático nem reprodução sem gesto.
