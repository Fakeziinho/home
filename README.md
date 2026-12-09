# Uma carta para Alessandra

## Antes de enviar para ela
1. Em `js/config.js`, troque `assinatura: "eu"` pelo seu nome ou apelido.
2. Leia a carta e reescreva o que não soar como você.
3. (Opcional) Cole em `mensagemDela.trecho` um pedaço da mensagem que ela te enviou.
4. Coloque a música em `assets/audio/until-i-found-you.mp3` (o nome precisa ser exatamente esse).

## Ver no computador
Abra `index.html` no navegador.

## Publicar no GitHub Pages
1. Crie um repositório (um nome sem o nome dela é melhor, ex.: `uma-carta`).
2. Envie **o conteúdo** desta pasta, de forma que `index.html` fique na raiz.
3. Settings > Pages > Source: "Deploy from a branch" > `main` / `(root)` > Save.
4. Em alguns minutos o link aparece na mesma tela.

**Privacidade:** no plano gratuito o repositório é público. Fotos e nome dela ficam
visíveis para quem encontrar o repositório ou o link. O site pede aos buscadores
para não indexá-lo, mas isso não o torna privado. Depois que ela vir, você pode
desativar o Pages e apagar o repositório.

**Música:** enviar um MP3 comercial para um repositório público pode violar direitos
autorais e o arquivo pode ser removido.

## Onde editar
| O que | Onde |
|---|---|
| Textos, carta, legendas, nome, música | `js/config.js` |
| Fotos | `assets/img/` + `galeria.fotos` no `config.js` |
| Cores e fontes | início de `css/base.css` |
| Envelope / seções / player | `css/envelope.css`, `css/historia.css`, `css/player.css` |

Para adicionar uma foto: salve em `assets/img/` (de preferência `.webp` ou `.jpg`,
até uns 1200 px de largura) e copie uma linha em `galeria.fotos`.
