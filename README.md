# RARU Storie

Prévia de uma loja virtual de colabs raras e edições limitadas, para o mercado de luxo brasileiro.

## Como abrir

Baixe o projeto e abra o arquivo `index.html` no navegador. Não é preciso instalar nada. Quem tem o Node.js também pode usar `npm run dev`.

## O que já funciona

- Menu por grife, artista e marca, busca, filtros e ordenação
- Página inicial com os mais raros, as colabs e as novidades
- Página do tênis com escolha de tamanho
- Preços, parcelas e desconto no Pix, que estão escondidos por enquanto
- Carrinho e lista de desejos, que continuam salvos no navegador da pessoa
- Páginas de ajuda, contato e políticas
- Versão para celular
- Ligação com o banco de dados, que passa a valer quando os dados do Supabase entram em `js/config.js`

## Antes de começar a vender

Esta loja é uma vitrine: nada está à venda. Quem assumir o projeto precisa trocar ou completar:

- [ ] Produtos, preços, tamanhos e estoque, que são exemplos
- [ ] Desconto no Pix e número de parcelas, em `js/config.js`
- [ ] Fotos: muitas são de um modelo parecido, na lista `PARECIDAS` de `js/fotos.js`. Troque por fotos próprias ou autorizadas. A foto do Prada Downtown é da Farfetch e depende de autorização
- [ ] Fotos da página Sobre: são do Unsplash e não mostram a loja real. `img/sobre-tenis.jpg` é de Danist Soh (unsplash.com/photos/ZZuiaWZBWNU) e `img/sobre-sao-paulo.jpg` é de Caroline Badran (unsplash.com/photos/uKj1kHUb1Gc). Troque por fotos do seu espaço
- [ ] Contato, CNPJ, endereço e os textos entre colchetes
- [ ] Políticas de envio, troca e privacidade, com revisão de um profissional
- [ ] Forma de pagamento, que ainda não existe
- [ ] Conta do cliente, rastreio e formulários, que ainda não enviam nada
- [ ] Banco de dados, com um projeto próprio no Supabase
- [ ] Autorização para vender e anunciar as marcas citadas

Os preços estão escondidos. Para mostrar, coloque os valores de verdade nos produtos e mude `mostrarPrecos` para `true` em `js/config.js`.

Quando tudo estiver pronto, mude `previa` para `false` em `js/config.js`, para tirar o aviso "Site em construção". Para aparecer no Google, apague a linha `noindex` do `index.html` e o bloco `headers` do `vercel.json`.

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
| Fotos da página Sobre | `img/sobre-tenis.jpg` e `img/sobre-sao-paulo.jpg` |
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

Para usar uma foto, coloque o arquivo na pasta `img` e escreva `img/arquivo.jpg` no campo `foto` do produto. Use fotos suas, porque as fotos e os logos das marcas são protegidos.

A página do tênis sempre mostra quatro imagens. Para usar quatro fotos diferentes, coloque os endereços na lista `fotos`. Com menos de quatro, a loja completa com detalhes da primeira.
