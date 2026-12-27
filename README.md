# Rarus Storie

Prévia de uma loja virtual de tênis raros e colabs.

## Como abrir

Baixe o projeto e abra o arquivo `index.html` no navegador. Não é preciso instalar nada.

## O que já funciona

- Página inicial, lista com filtros, busca e ordenação por preço
- Página do tênis com escolha de tamanho
- Sacola, que continua salva no navegador da pessoa
- Versão para celular
- Ligação com o banco de dados, que passa a valer quando os dados do Supabase entram em `js/config.js`

## O que ainda é exemplo

- Os modelos, preços e tamanhos não são estoque real.
- Os tênis são ilustrações, no lugar das fotos.
- O pagamento e o pedido de "Não achou o seu?" não enviam nada.
- Os textos entre colchetes, como autenticidade e entrega, precisam ser escritos.

## Onde mudar

| O que | Arquivo |
|---|---|
| Nome da marca e moeda | `js/config.js` |
| Endereço e chave pública do banco | `js/config.js` |
| Tênis, preços e tamanhos de exemplo | `js/produtos.js` |
| Tabelas do banco | `banco/criar-banco.sql` |
| Cores e letras | `css/estilo.css` |
| Páginas da loja | `js/app.js` |

## Banco de dados (Supabase)

1. Crie um projeto em [supabase.com](https://supabase.com/dashboard).
2. No menu **SQL Editor**, cole todo o conteúdo de `banco/criar-banco.sql` e clique em **Run**. Isso é feito uma vez só.
3. Copie a **Project URL** e a **Publishable key** para `js/config.js`.

Nunca coloque neste projeto a chave secreta (`sb_secret_...`) nem a senha do banco: o repositório é público.

Depois de ligado, os produtos são editados no **Table Editor** do Supabase:

- `produtos`: nome, preço, marca e foto. Desmarque `ativo` para esconder um par e marque `destaque` para ele aparecer na página inicial.
- `estoque`: quantos pares existem de cada tamanho. Com quantidade 0, o tamanho fica indisponível na loja.
- `clientes`, `pedidos` e `itens_pedido`: ficam vazias até a compra ser ligada. Visitantes não conseguem ler essas tabelas.

## Fotos

Para usar uma foto, crie a pasta `img`, coloque o arquivo nela e escreva `img/arquivo.jpg` no campo `foto` do produto. Use fotos suas, porque as fotos e os logos das marcas são protegidos.
