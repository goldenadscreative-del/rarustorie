# Loja de tênis raros

Prévia de uma loja virtual de tênis raros e colabs. O nome da marca ainda não foi escolhido, por isso o projeto usa um nome provisório e a loja mostra "SUA MARCA".

## Como abrir

Baixe o projeto e abra o arquivo `index.html` no navegador. Não é preciso instalar nada.

## O que já funciona

- Página inicial, lista com filtros, busca e ordenação por preço
- Página do tênis com escolha de tamanho
- Sacola, que continua salva no navegador da pessoa
- Versão para celular

## O que ainda é exemplo

- Os modelos, preços e tamanhos não são estoque real.
- Os tênis são ilustrações, no lugar das fotos.
- O pagamento e o pedido de "Não achou o seu?" não enviam nada.
- Os textos entre colchetes, como autenticidade e entrega, precisam ser escritos.

## Onde mudar

| O que | Arquivo |
|---|---|
| Nome da marca e moeda | `js/config.js` |
| Tênis, preços e tamanhos | `js/produtos.js` |
| Cores e letras | `css/estilo.css` |
| Páginas da loja | `js/app.js` |

Para usar uma foto, crie a pasta `img`, coloque o arquivo nela e acrescente `foto: 'img/arquivo.jpg'` ao produto em `js/produtos.js`. Use fotos suas, porque as fotos e os logos das marcas são protegidos.
