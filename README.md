# Rarus Storie

Prévia de uma loja virtual de colabs raras e edições limitadas, para o mercado de luxo brasileiro.

## Como abrir

Baixe o projeto e abra o arquivo `index.html` no navegador. Não é preciso instalar nada. Quem tem o Node.js também pode usar `npm run dev`.

## O que já funciona

- Menu por grife, artista e marca, busca, filtros e ordenação
- Página inicial com os mais raros, as colabs e as novidades
- Página do tênis com escolha de tamanho e preço no Pix
- Carrinho e lista de desejos, que continuam salvos no navegador da pessoa
- Páginas de ajuda, contato e políticas
- Versão para celular
- Ligação com o banco de dados, que passa a valer quando os dados do Supabase entram em `js/config.js`

## O que ainda é exemplo

- Os modelos, preços e tamanhos não são estoque real.
- Muitas fotos são de um modelo parecido. A lista está em `PARECIDAS`, no arquivo `js/fotos.js`, e precisa ser trocada antes de vender.
- O desconto no Pix e as parcelas são exemplos.
- O pagamento, a conta, o rastreio e os formulários não enviam nada.
- Os textos entre colchetes, como autenticidade e contato, precisam ser escritos.

## Onde mudar

| O que | Arquivo |
|---|---|
| Nome da marca, moeda, Pix, parcelas e contato | `js/config.js` |
| Colabs do menu, banner principal e página inicial | `js/menu.js` |
| Textos de ajuda e políticas | `js/paginas.js` |
| Endereço e chave pública do banco | `js/config.js` |
| Tênis, preços e tamanhos de exemplo | `js/produtos.js` |
| Fotos dos tênis e créditos | `fotos` e `js/fotos.js` |
| Tabelas do banco | `banco/criar-banco.sql` |
| Cores e letras | `css/estilo.css` |
| Ilustração do banner da página Sobre | `js/showroom.js` |
| Telas da loja | `js/app.js` |

## Banco de dados (Supabase)

1. Crie um projeto em [supabase.com](https://supabase.com/dashboard).
2. No menu **SQL Editor**, cole todo o conteúdo de `banco/criar-banco.sql` e clique em **Run**. Isso é feito uma vez só.
3. Copie a **Project URL** e a **Publishable key** para `js/config.js`.

Nunca coloque neste projeto a chave secreta (`sb_secret_...`) nem a senha do banco: o repositório é público.

Depois de ligado, os produtos são editados no **Table Editor** do Supabase:

- `produtos`: nome, preço, marca, descrição e fotos. Desmarque `ativo` para esconder um par. O carrossel principal usa os pares da lista `CAPA`, em `js/menu.js`. Preencha `preco_antigo` só se o par já foi vendido por esse preço.
- `marcas`: marcas aceitas em `produtos`. Para vender uma marca nova, acrescente o nome dela aqui primeiro.
- `colab`, em `produtos`, precisa ter o nome do parceiro, como `Nike x Kanye West`, para o par aparecer na página da colab.
- `estoque`: quantos pares existem de cada tamanho. Com quantidade 0, o tamanho fica indisponível na loja. Acessórios usam o tamanho `Único`.
- `clientes`, `pedidos` e `itens_pedido`: ficam vazias até a compra ser ligada. Visitantes não conseguem ler essas tabelas.

## Fotos

Para usar uma foto, crie a pasta `img`, coloque o arquivo nela e escreva `img/arquivo.jpg` no campo `foto` do produto. Use fotos suas, porque as fotos e os logos das marcas são protegidos.

A página do tênis sempre mostra quatro imagens. Para usar quatro fotos diferentes, coloque os endereços na lista `fotos`. Com menos de quatro, a loja completa com detalhes da primeira.
