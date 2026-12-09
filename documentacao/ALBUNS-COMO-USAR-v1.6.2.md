# Álbuns — Master 1.6.2

> Complemento obrigatório no Master 1.7.1: `ALBUNS-IDENTIFICADOR-v1.7.1.md`. Nunca use barras no identificador.

Este pacote corrige a diferença entre o formato solicitado ao navegador e o formato que ele realmente gera. O problema exige duas partes combinadas: `album/index.html` atualizado e permissões SQL compatíveis.

## O que foi encontrado

- Nos logs da Ana Paula, uma foto decorada `.jpg` enviada pelo iPhone foi bloqueada por RLS em `storage.objects`.
- Nos logs da Alice, uma imagem PNG saiu do canvas com caminho terminado em `.webp`; o bucket não aceitava `image/png`.
- O Master 1.6.1 já tinha SQL para JPEG, mas seu `album/index.html` ainda usava WebP fixo no nome e no envio. Reutilizar essa página podia repetir o problema em um álbum novo.

## Para criar o próximo álbum

1. Use a pasta deste Master como base. Copie a pasta `album/` inteira; não reutilize um `album/index.html` antigo.
2. Em `album/config.js`, altere `eventoId`, os textos e as cores. O identificador deve ser exclusivo e usar no máximo 35 caracteres entre letras minúsculas, números e hífens, sem espaços ou acentos.
3. Substitua `album/assets/moldura.png` pela moldura da cliente: PNG transparente, 1080×1920. O original da fotografia continua sendo guardado sem moldura.
4. Abra `supabase/CRIAR-ALBUM-TESTE.sql` e troque somente o valor de `v_evento` pelo mesmo `eventoId` do config. Não altere os nomes das políticas nem crie defaults na tabela `fotos`.
5. No projeto Supabase já usado pela Premium Invites, abra SQL Editor, cole o arquivo inteiro e execute. É seguro executar novamente para o mesmo evento: as quatro políticas são criadas ou atualizadas.
6. Publique os arquivos do convite e do álbum no GitHub. As pastas de fotos são criadas no primeiro envio; não é preciso criá-las no painel do Storage.
7. Abra o álbum publicado em uma aba nova, selecione uma foto, informe um nome e toque em **Adicionar ao álbum**. Confira se ela aparece na galeria.

O SQL foi feito para o projeto existente, onde já há `public.fotos`, o bucket público `fotos-eventos` e o bucket privado `originais-eventos`. Ele interrompe com uma mensagem se estiver no projeto errado. Não cria projeto, tabela ou buckets novos.

## Para um álbum que já existe

- As regras dos nove eventos identificados no projeto foram alinhadas durante esta correção.
- Os arquivos dos álbuns Ana Paula, Natalia/Luiza, Gabrielle, Julia Eduarda, Débora Clara, Mariana e Alice foram atualizados nos respectivos repositórios, mantendo configs, cores, molduras e os demais arquivos.
- Para outro álbum V6, substitua `album/index.html` pela versão nova, mantenha seu `album/config.js` e sua moldura e execute o SQL com o eventoId correto.
- `supabase/CORRIGIR-ALBUNS-EXISTENTES.sql` contém os nove identificadores encontrados nesta revisão. Ele serve para reaplicar essa correção nesse mesmo projeto; para uma cliente nova, use `CRIAR-ALBUM-TESTE.sql`.

## O que a versão nova faz

- Confere a assinatura dos bytes que o canvas gerou.
- Usa WebP quando disponível; tenta JPEG e depois PNG quando necessário.
- Usa extensão e MIME coerentes com cada imagem e miniatura, inclusive ao compartilhar/baixar a foto.
- Permite WebP, JPG, JPEG e PNG para as versões publicadas. Preserva JPEG, PNG, WebP, HEIC e HEIF como originais, quando o navegador consegue abrir a foto para preparar a prévia.
- Mantém originais privados e limita cada política à pasta do evento. Não desliga RLS e não libera substituição de fotos (`upsert` continua falso).
- Mantém os arquivos já enviados durante uma tentativa e informa em qual etapa ocorreu a falha.
- Mantém o limite de 5 MB por versão decorada/miniatura e o limite de original configurado no álbum. HEIC/HEIF sem decodificação no navegador ainda precisa ser escolhido em versão JPG; esta correção não instala um conversor HEIC.

## Verificação realizada em 04/12/2026

- Oito testes de envio real com a chave pública e permissões `anon`: WebP, JPG, JPEG e PNG nos eventos Ana Paula e Natalia/Luiza.
- Em cada teste: upload do original, foto decorada e miniatura; INSERT e leitura em `public.fotos`; leitura pública das imagens decoradas; tentativa de acesso público ao original negada.
- Tentativa de upload em um identificador não cadastrado: negada.
- O script do mesmo evento foi executado duas vezes para validar repetição sem erro.
- Testes locais de codecs, assinaturas, simulação do Safari, nomes/MIMEs dos uploads, retentativa e miniatura sem `createImageBitmap` passaram.
- As oito linhas e os 24 objetos criados exclusivamente para a verificação foram removidos. As políticas temporárias de limpeza também foram removidas. A foto que já existia antes dos testes foi preservada.
- A validação em um iPhone físico após esta atualização fica para a conferência do dispositivo: a simulação de codecs não substitui esse teste.

O fluxo anônimo V6 já usado nos álbuns foi mantido. O modo de teste e os controles descritos em `SEGURANCA.md` continuam separados desta correção de compatibilidade.

## Testes locais do pacote

Com Node 18 ou posterior, na pasta do Master:

```sh
node tests/test-static.mjs
node tests/test-album-codecs.mjs
```

Documentação técnica de apoio:

- https://supabase.com/docs/guides/storage/security/access-control
- https://supabase.com/docs/guides/storage/uploads/standard-uploads
