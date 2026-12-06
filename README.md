# IsoStore

## Publicar no GitHub Pages

1. Envie este projeto para um repositório GitHub.
2. Em **Settings > Pages**, selecione **GitHub Actions** como origem da publicação.
3. Envie uma alteração para a branch `main` ou `master`, ou execute manualmente o workflow **Deploy static site to GitHub Pages** na aba **Actions**.

O workflow publica a pasta `public`, que contém a página e os vídeos dos produtos. O site nao precisa de Node.js para ser publicado.

## Hospedagem estática

O GitHub Pages nao executa `server.js`, APIs ou banco de dados. A página e os vídeos funcionam como arquivos estáticos.
