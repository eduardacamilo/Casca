# Vídeos de ajuda

Gera vídeos narrados do protótipo (`public/videos/<id>.mp4`) — por exemplo, para anexar a um painel de ajuda do seu produto.
Cada vídeo grava o protótipo (Edge/Chrome) com um cursor visível e narra com voz feminina neural (`pt-BR-FranciscaNeural`, via `edge-tts`).

## Requisitos (uma vez)
- Node 20+ e Python 3 com `pip install edge-tts` (usa o serviço online de voz da Microsoft: o texto da narração é enviado para gerar o áudio).
- Microsoft Edge ou Chrome instalado (caminho em `NAVEGADOR`; o padrão é o Edge do Windows).
- `cd tools/videos && npm install`

## Gerar
1. Suba o protótipo: `npm run dev -- --host 127.0.0.1 --port 5173` (na raiz).
2. `cd tools/videos && node gerar.mjs exemplo` (ou `node gerar.mjs todos`).

O roteiro de cada vídeo fica em `roteiros/<id>.mjs`: uma lista de passos `{ fala, acao }`. A fala é narrada e a ação roda ao mesmo tempo na tela. `roteiros/exemplo.mjs` é o roteiro de exemplo do ProtoShell (tela `/produtos`) — copie-o como ponto de partida para as telas do seu protótipo.
O áudio de cada fala fica em cache (`.cache/`): mudou o texto, só aquele trecho é gerado de novo.
Depois de gerar, o arquivo fica em `public/videos/<id>.mp4`; o ProtoShell não tem hoje um painel de ajuda que liste vídeos por tela — linke o arquivo gerado de onde fizer sentido no seu protótipo (ex.: um botão de ajuda na própria tela).
