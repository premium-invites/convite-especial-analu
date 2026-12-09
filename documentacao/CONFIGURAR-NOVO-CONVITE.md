# Novo convite a partir do Master Premium Invites v1.7.1

1. Faça uma **cópia** do ZIP Master. Não edite a versão original.
2. Prepare as imagens (nomes em `assets/`): `carta.webp`, `principal.webp`, `manual.webp`, `dresscode.webp`, `presentes.webp`, `info.webp`, `preview-whatsapp.jpg` (1200x630 JPEG). Opcional: `video.mp4`, `musica.mp3` (MP3 real).
3. Substitua as artes, preserve a estrutura. O QR Code do álbum usa `album/` se contratado; a moldura é `album/assets/moldura.png` 1080x1920 PNG transparente.
4. Edite **somente os dados de cada cliente** em `config.js` (nome, XV, data, local, WhatsApp, mapa, tema, opções `true/false`, hotspots/editor, RSVP). Configure `confirmacao.eventoId` com um ID exclusivo por festa.
5. Se houver RSVP, no Supabase execute **02** para o evento; opcionalmente **04** para obter o link secreto do painel, e **03** para ativar/desativar notificações. A estrutura **01** e a Edge Function são instaladas só uma vez no projeto. Se atualizar da v1.6.2, execute SQL **06** antes de publicar a Edge Function 1.7.
6. Se houver álbum V6, configure `album/config.js`, a moldura e execute `supabase/CRIAR-ALBUM-TESTE.sql` com o mesmo eventoId do álbum (ex.: `sthefany-29-01-2027`, sem barras, até 35 caracteres). Após editar os dois arquivos, execute `node ferramentas/verificar-album.mjs` e só prossiga se passar. Execute o SQL **somente para testes fictícios**. O modo V6 atual tem uploads anônimos; não publique QR Code em festas reais sem um backend mais seguro.
7. Publique o repositório no GitHub Pages com Jekyll habilitado (Source: Deploy from a branch, `main` / `(root)`). **Não crie `.nojekyll`**: o Jekyll resolve automaticamente as tags OG para o preview WhatsApp.
8. Teste no celular e desktop: carta, vídeo e áudio depois do primeiro toque, botões, RSVP (0 a 3 acompanhantes por padrão, nome e parentesco obrigatórios), painel secreto, CSV/Excel, e-mail (se ativado) e álbum (se contratado).

A chave `sb_publishable_...` é pública; **NUNCA** inclua `service_role`, `sb_secret_`, `RESEND_API_KEY` nem a chave privada do painel no repositório.
