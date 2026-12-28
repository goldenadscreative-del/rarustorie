-- Banco de dados da loja RARU Storie (Supabase / PostgreSQL).
-- Cole tudo no SQL Editor do Supabase e clique em Run, uma vez só.
-- Se algo falhar, nada é criado pela metade.

begin;

-- 1. Tabelas ---------------------------------------------------------------

-- Marcas e tipos de acessório aceitos em produtos. Quando a marca também está em
-- js/menu.js, o nome precisa ser igual, senão o produto não aparece na página dela.
create table public.marcas (
  nome text primary key
);

create table public.produtos (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  nome text not null,
  -- Ex.: 'Nike x Kanye West'. O nome do parceiro põe o par na página da colab.
  colab text not null default '',
  marca text not null references public.marcas (nome) on update cascade,
  cano text not null default 'baixo' check (cano in ('alto', 'baixo')),
  preco numeric(10, 2) not null check (preco > 0),
  -- Só preencha se o par já foi vendido por esse preço.
  preco_antigo numeric(10, 2) check (preco_antigo > 0),
  descricao text,
  -- "foto" é a principal e "fotos" é a galeria da página do tênis. As outras são
  -- opcionais: sem elas, a página inicial usa a foto principal.
  foto text,
  fotos text[],
  foto_capa text,
  foto_vitrine text,
  fundo text not null default '#e6e6e6' check (fundo ~ '^#[0-9a-fA-F]{6}$'),
  -- Cores da ilustração, usada só enquanto o par não tem foto.
  cores jsonb not null default '{"base":"#ffffff","reforco":"#c9c9c9","detalhe":"#ffffff","cadarco":"#ffffff","sola":"#ffffff","solado":"#c9c9c9","textura":"#ececec"}',
  ativo boolean not null default true,
  -- Menor primeiro na loja. Em Novidades, a ordem é a inversa.
  ordem integer not null default 1000,
  criado_em timestamptz not null default now()
);

-- Uma linha por tamanho de cada tênis. Acessórios usam o tamanho 'Único'. A quantidade nunca fica negativa,
-- então o último par não pode ser vendido duas vezes.
create table public.estoque (
  produto_id text not null references public.produtos (id) on update cascade on delete cascade,
  tamanho text not null check (tamanho in ('20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', 'Único')),
  quantidade integer not null default 1 check (quantidade >= 0),
  primary key (produto_id, tamanho)
);

create table public.clientes (
  id uuid primary key default gen_random_uuid(),
  -- Preenchido quando a pessoa tem login na loja.
  usuario_id uuid unique references auth.users (id) on delete set null,
  nome text not null,
  email text not null,
  telefone text,
  criado_em timestamptz not null default now()
);

create table public.pedidos (
  id uuid primary key default gen_random_uuid(),
  numero bigint generated always as identity unique,
  cliente_id uuid not null references public.clientes (id),
  situacao text not null default 'aguardando_pagamento'
    check (situacao in ('aguardando_pagamento', 'pago', 'enviado', 'entregue', 'cancelado')),
  frete numeric(10, 2) not null default 0 check (frete >= 0),
  total numeric(10, 2) not null check (total >= 0),
  endereco jsonb,
  criado_em timestamptz not null default now()
);

create table public.itens_pedido (
  id bigint generated always as identity primary key,
  pedido_id uuid not null references public.pedidos (id) on delete cascade,
  produto_id text not null references public.produtos (id) on update cascade,
  tamanho text not null,
  quantidade integer not null default 1 check (quantidade > 0),
  -- Preço no dia da compra, para o pedido não mudar se o produto mudar.
  preco_unitario numeric(10, 2) not null check (preco_unitario >= 0)
);

create index on public.produtos (marca);
create index on public.pedidos (cliente_id);
create index on public.itens_pedido (pedido_id);
create index on public.itens_pedido (produto_id);

-- 2. Regras de acesso ------------------------------------------------------
-- Visitantes só leem produtos ativos e o estoque deles. Cada cliente com login
-- só lê os próprios dados. Ninguém altera nada pelo site: isso é feito no painel
-- do Supabase ou, no futuro, pelo servidor que cuidar do pagamento.

alter table public.marcas enable row level security;
alter table public.produtos enable row level security;
alter table public.estoque enable row level security;
alter table public.clientes enable row level security;
alter table public.pedidos enable row level security;
alter table public.itens_pedido enable row level security;

revoke all on public.marcas, public.produtos, public.estoque, public.clientes, public.pedidos, public.itens_pedido
  from anon, authenticated;
grant select on public.produtos, public.estoque to anon, authenticated;
grant select on public.clientes, public.pedidos, public.itens_pedido to authenticated;
grant select, insert, update, delete
  on public.marcas, public.produtos, public.estoque, public.clientes, public.pedidos, public.itens_pedido
  to service_role;

create policy "Todos veem produtos ativos" on public.produtos
  for select to anon, authenticated using (ativo);

create policy "Todos veem estoque de produtos ativos" on public.estoque
  for select to anon, authenticated
  using (exists (select 1 from public.produtos p where p.id = produto_id and p.ativo));

create policy "Cliente ve o proprio cadastro" on public.clientes
  for select to authenticated using (usuario_id = (select auth.uid()));

create policy "Cliente ve os proprios pedidos" on public.pedidos
  for select to authenticated
  using (exists (select 1 from public.clientes c where c.id = cliente_id and c.usuario_id = (select auth.uid())));

create policy "Cliente ve os itens dos proprios pedidos" on public.itens_pedido
  for select to authenticated
  using (exists (select 1 from public.pedidos p where p.id = pedido_id));

-- 3. Marcas e produtos de EXEMPLO ------------------------------------------
-- Modelos, preços e quantidades inventados. Troque pelos seus no Table Editor.

insert into public.marcas (nome) values
  ('Nike'), ('Jordan'), ('adidas'), ('Louis Vuitton'), ('Asics'), ('New Balance'), ('Salomon'), ('On'),
  ('Onitsuka Tiger'), ('Reebok'), ('Puma'), ('Prada'),
  ('Meias'), ('Ecobags'), ('Chaveiros');

insert into public.produtos (id, nome, colab, marca, cano, preco, fundo, cores, ordem) values
  ('air-yeezy', 'Air Yeezy “Net Tan”', 'Nike x Kanye West', 'Nike', 'alto', 24900, '#eee3d3', '{"base": "#c9a27a", "reforco": "#b98d63", "detalhe": "#d8c7ad", "cadarco": "#c9b79a", "sola": "#eef0e2", "solado": "#8b8a88", "textura": "#d8c7ad"}', 10),
  ('mca-af1', 'Air Force 1 Low “MCA”', 'Nike x Off-White', 'Nike', 'baixo', 19800, '#dbe6f4', '{"base": "#7fa6d9", "reforco": "#7fa6d9", "detalhe": "#8db1e0", "cadarco": "#ffffff", "sola": "#7fa6d9", "solado": "#6b93c8", "textura": "#c3c7cb"}', 20),
  ('nike-mag', 'Mag', 'Nike x De Volta para o Futuro', 'Nike', 'alto', 189000, '#dde6e8', '{"base": "#a7a59f", "reforco": "#8f8e8a", "detalhe": "#b9b7b0", "cadarco": "#d9d8d2", "sola": "#8d8f8c", "solado": "#5f7f86", "textura": "#9b9a94"}', 30),
  ('skepta-97', 'Air Max 97 Ultra', 'Nike x Skepta', 'Nike', 'baixo', 3900, '#efddd6', '{"base": "#b9705f", "reforco": "#3b3f52", "detalhe": "#1d1d20", "cadarco": "#1d1d20", "sola": "#1d1d20", "solado": "#2a2a2c", "textura": "#8a9a4a"}', 40),
  ('cojp-aj1', 'Air Jordan 1 High “CO.JP”', 'Edição Japão', 'Jordan', 'alto', 4900, '#e6e9ec', '{"base": "#d9dcdf", "reforco": "#b4b9be", "detalhe": "#c8ccd0", "cadarco": "#e6e8ea", "sola": "#ffffff", "solado": "#b4b9be", "textura": "#eceeef"}', 50),
  ('supreme-blazer', 'SB Blazer', 'Nike x Supreme', 'Nike', 'alto', 6900, '#f0d6d6', '{"base": "#a3202a", "reforco": "#a3202a", "detalhe": "#8c1a23", "cadarco": "#1b1b1d", "sola": "#f1ece0", "solado": "#d9d2c2", "textura": "#23242b"}', 60),
  ('afew-koi', 'Gel-Lyte III “Koi”', 'Asics x Afew', 'Asics', 'baixo', 5900, '#eee6d8', '{"base": "#e6e6e4", "reforco": "#a3202c", "detalhe": "#f2f2f0", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#2a2a2c", "textura": "#1b1b1d"}', 70),
  ('nigo-preto', 'Superstar “Bearfoot” preto', 'adidas x Nigo', 'adidas', 'baixo', 2900, '#e4e3e0', '{"base": "#1b1b1d", "reforco": "#1b1b1d", "detalhe": "#1b1b1d", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#e9e9e7", "textura": "#ffffff"}', 80),
  ('don-af1', 'Air Force 1 High', 'Nike x Just Don', 'Nike', 'alto', 3400, '#dfe5ea', '{"base": "#ffffff", "reforco": "#f4f4f2", "detalhe": "#ffffff", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#ececea", "textura": "#efefec"}', 90),
  ('staple-dunk', 'SB Dunk Low “Pigeon”', 'Nike x Staple', 'Nike', 'baixo', 12900, '#e6e4e8', '{"base": "#a9a8ad", "reforco": "#77767d", "detalhe": "#d9d8da", "cadarco": "#e9e8ea", "sola": "#ffffff", "solado": "#e27a5f", "textura": "#c9c8cc"}', 100),
  ('nigo-branco', 'Superstar “Bearfoot” branco', 'adidas x Nigo', 'adidas', 'baixo', 2900, '#e8e4dc', '{"base": "#ffffff", "reforco": "#f4f4f2", "detalhe": "#ffffff", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#ececea", "textura": "#1b1b1d"}', 110),
  ('ye-red', 'Air Yeezy 2 “Red October”', 'Nike x Kanye West', 'Nike', 'alto', 78000, '#f0d3d0', '{"base": "#c4161c", "reforco": "#a80f16", "detalhe": "#c4161c", "cadarco": "#d8232a", "sola": "#c4161c", "solado": "#a80f16", "textura": "#8f0c12"}', 120),
  ('lv-af1', 'Air Force 1 Low', 'Nike x Louis Vuitton', 'Nike', 'baixo', 48000, '#f1e4cd', '{"base": "#c79a63", "reforco": "#6b4426", "detalhe": "#e9d3ae", "cadarco": "#ffffff", "sola": "#f7f3ea", "solado": "#6b4426", "textura": "url(#pchk)"}', 130),
  ('dior-aj1', 'Air Jordan 1 High', 'Jordan x Dior', 'Jordan', 'alto', 65000, '#dfe5ea', '{"base": "#ffffff", "reforco": "#a9b4c0", "detalhe": "#ffffff", "cadarco": "#a9b4c0", "sola": "#ffffff", "solado": "#b9c6d2", "textura": "url(#pdot)"}', 140),
  ('ow-aj1', 'Air Jordan 1 “Chicago”', 'Jordan x Off-White', 'Jordan', 'alto', 42000, '#f3d5d2', '{"base": "#ffffff", "reforco": "#c8202c", "detalhe": "#ffffff", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#c8202c", "textura": "#15151a"}', 150),
  ('ts-aj1', 'Air Jordan 1 Low', 'Jordan x Travis Scott', 'Jordan', 'baixo', 12000, '#e2d6c5', '{"base": "#f3ead9", "reforco": "#6b4a35", "detalhe": "#1c1a19", "cadarco": "#f3ead9", "sola": "#f3ead9", "solado": "#6b4a35", "textura": "#f3ead9"}', 160),
  ('lv-don', 'Don', 'Louis Vuitton x Kanye West', 'Louis Vuitton', 'alto', 45000, '#eadfd3', '{"base": "#efe6d8", "reforco": "#b08a5e", "detalhe": "#efe6d8", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#b08a5e", "textura": "#e3d3bb"}', 170),
  ('ye-zen', 'Air Yeezy 1 “Zen Grey”', 'Nike x Kanye West', 'Nike', 'alto', 35000, '#e4e2dd', '{"base": "#b9b6ae", "reforco": "#8f8c86", "detalhe": "#d6d3cb", "cadarco": "#e9e6de", "sola": "#e9e6de", "solado": "#f0b7bd", "textura": "#77746f"}', 180),
  ('tif-af1', 'Air Force 1 Low “1837”', 'Nike x Tiffany & Co.', 'Nike', 'baixo', 9500, '#c9ece7', '{"base": "#1b1b1d", "reforco": "#1b1b1d", "detalhe": "#1b1b1d", "cadarco": "#74d1c6", "sola": "#1b1b1d", "solado": "#1b1b1d", "textura": "#74d1c6"}', 190),
  ('ts-frag', 'Air Jordan 1 High', 'Jordan x Travis Scott x Fragment', 'Jordan', 'alto', 24000, '#d6dff0', '{"base": "#ffffff", "reforco": "#1f4fa3", "detalhe": "#17171a", "cadarco": "#ffffff", "sola": "#f6f1e4", "solado": "#1f4fa3", "textura": "#17171a"}', 200),
  ('sb-freddy', 'SB Dunk Low “Freddy Krueger”', 'Nike SB', 'Nike', 'baixo', 150000, '#e6dccb', '{"base": "#b23a2e", "reforco": "#c9b08d", "detalhe": "#c3c6ca", "cadarco": "#b59a78", "sola": "#ece3cf", "solado": "#2f3a34", "textura": "#3f4b3c"}', 205),
  ('bj-dunk', 'SB Dunk Low “Chunky Dunky”', 'Nike x Ben & Jerry’s', 'Nike', 'baixo', 15000, '#cfe8f5', '{"base": "#ffffff", "reforco": "#3aa0d8", "detalhe": "#f7c92e", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#5ea83c", "textura": "url(#pcow)"}', 210),
  ('gucci-gaz', 'Gazelle', 'adidas x Gucci', 'adidas', 'baixo', 7500, '#d3e2d8', '{"base": "#1f5a43", "reforco": "#1f5a43", "detalhe": "#b5232f", "cadarco": "#f4ead2", "sola": "#f4ead2", "solado": "#b98a52", "textura": "url(#pdot)"}', 220),
  ('prada-ss', 'Superstar', 'adidas x Prada', 'adidas', 'baixo', 6900, '#e6e6e6', '{"base": "#ffffff", "reforco": "#ececec", "detalhe": "#ffffff", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#dcdcdc", "textura": "#17171a"}', 230),
  ('prada-downtown', 'Downtown', '', 'Prada', 'baixo', 8900, '#e9e9e9', '{"base": "#1b1b1d", "reforco": "#121214", "detalhe": "#c9c9cc", "cadarco": "#111113", "sola": "#1b1b1d", "solado": "#121214", "textura": "#232326"}', 235),
  ('miu-530', '530 SL', 'New Balance x Miu Miu', 'New Balance', 'baixo', 14900, '#efe3d6', '{"base": "#d5bba1", "reforco": "#b98d68", "detalhe": "#e6d5c3", "cadarco": "#f4ece2", "sola": "#f7f1e8", "solado": "#a87a55", "textura": "#c9a888"}', 240),
  ('loewe-cloudtilt', 'Cloudtilt Hi', 'On x Loewe', 'On', 'alto', 7900, '#e4e2d6', '{"base": "#24241f", "reforco": "#17171a", "detalhe": "#6c6a45", "cadarco": "#e6decb", "sola": "#e6decb", "solado": "#6c6a45", "textura": "#3a3a33"}', 250),
  ('mm6-cross', 'Cross Dust', 'Salomon x MM6 Maison Margiela', 'Salomon', 'baixo', 5900, '#e2e2e0', '{"base": "#1d1d1f", "reforco": "#2b2b2e", "detalhe": "#1d1d1f", "cadarco": "#f2f2ef", "sola": "#1d1d1f", "solado": "#0d0d0e", "textura": "#3a3a3e"}', 260),
  ('wb-samba', 'Samba “Silver”', 'adidas x Wales Bonner', 'adidas', 'baixo', 6900, '#e6e8ea', '{"base": "#c9ced3", "reforco": "#a8afb6", "detalhe": "#eef0f1", "cadarco": "#f4efe2", "sola": "#f1e9d6", "solado": "#b8793f", "textura": "#dfe3e6"}', 270),
  ('cb-quantum', 'Gel-Quantum 360 I “Sakuragai”', 'Asics x Cecilie Bahnsen', 'Asics', 'baixo', 3200, '#f6e4e4', '{"base": "#f3d5d5", "reforco": "#eac0c1", "detalhe": "#f8e6e5", "cadarco": "#ffffff", "sola": "#fbf0ef", "solado": "#e5b1b3", "textura": "#f7dedd"}', 280),
  ('jfg-9060', '9060 “Penny Cookie Pink”', 'New Balance x Joe Freshgoods', 'New Balance', 'baixo', 2900, '#f7dfe1', '{"base": "#f0b4bb", "reforco": "#b98a6a", "detalhe": "#f4c6cb", "cadarco": "#fff4ec", "sola": "#fbf3e4", "solado": "#7fa081", "textura": "#f7d3d6"}', 290),
  ('amm-aj4', 'Air Jordan 4 “Violet Ore”', 'Jordan x A Ma Maniére', 'Jordan', 'alto', 2900, '#e3dde2', '{"base": "#8d7f8a", "reforco": "#75666f", "detalhe": "#a4969f", "cadarco": "#e9e2da", "sola": "#efe7da", "solado": "#5d2f3a", "textura": "#9c8e98"}', 300),
  ('ow-aj4', 'Air Jordan 4 “Sail”', 'Jordan x Off-White', 'Jordan', 'alto', 5900, '#efe9dc', '{"base": "#f1e9d8", "reforco": "#e6dcc6", "detalhe": "#f5efe2", "cadarco": "#ffffff", "sola": "#f5efe2", "solado": "#e0d4ba", "textura": "#ece2cd"}', 310),
  ('ow-dunk50', 'Dunk Low “Lot 50”', 'Nike x Off-White', 'Nike', 'baixo', 6900, '#dddde2', '{"base": "#1d1d20", "reforco": "#121214", "detalhe": "#2a2a2e", "cadarco": "#6f4aa8", "sola": "#1d1d20", "solado": "#121214", "textura": "#b9bcc2"}', 320),
  ('ts-aj6', 'Air Jordan 6 “British Khaki”', 'Jordan x Travis Scott', 'Jordan', 'alto', 3900, '#ebe1cf', '{"base": "#c8b08a", "reforco": "#ab9068", "detalhe": "#d8c5a4", "cadarco": "#e9dcc4", "sola": "#f1e8d6", "solado": "#8c2f2b", "textura": "#bda377"}', 330),
  ('ts-aj4', 'Air Jordan 4 “Cactus Jack”', 'Jordan x Travis Scott', 'Jordan', 'alto', 9900, '#d5e4f1', '{"base": "#8bb8dc", "reforco": "#6fa3cd", "detalhe": "#1b1b1e", "cadarco": "#17171a", "sola": "#ffffff", "solado": "#17171a", "textura": "#a5c9e6"}', 340),
  ('ts-frag-low', 'Air Jordan 1 Low “Sail Military Blue”', 'Jordan x Travis Scott x Fragment', 'Jordan', 'baixo', 5900, '#dbe2f0', '{"base": "#f5f0e3", "reforco": "#27519f", "detalhe": "#f5f0e3", "cadarco": "#f5f0e3", "sola": "#f5f0e3", "solado": "#27519f", "textura": "#f5f0e3"}', 350),
  ('ts-velvet', 'Air Jordan 1 Low “Velvet Brown”', 'Jordan x Travis Scott', 'Jordan', 'baixo', 8900, '#e6d9ce', '{"base": "#4a3027", "reforco": "#38231c", "detalhe": "#4a3027", "cadarco": "#17171a", "sola": "#f0e6d4", "solado": "#38231c", "textura": "#17171a"}', 360),
  ('ts-olive', 'Air Jordan 1 Low “Medium Olive”', 'Jordan x Travis Scott', 'Jordan', 'baixo', 5900, '#e1e3d3', '{"base": "#f3ecdb", "reforco": "#6c7146", "detalhe": "#1c1a19", "cadarco": "#f3ecdb", "sola": "#f3ecdb", "solado": "#6c7146", "textura": "#f3ecdb"}', 370),
  ('ts-shy-pink', 'Air Jordan 1 Low “Shy Pink”', 'Jordan x Travis Scott', 'Jordan', 'baixo', 4900, '#f8e6ea', '{"base": "#f3e8d2", "reforco": "#f1dfc0", "detalhe": "#eeb4c8", "cadarco": "#f3e8d2", "sola": "#f1e3c4", "solado": "#eeb4c8", "textura": "#f7f1e6"}', 371),
  ('ts-reverse-mocha', 'Air Jordan 1 Low “Reverse Mocha”', 'Jordan x Travis Scott', 'Jordan', 'baixo', 11900, '#e9dfd3', '{"base": "#f3ead9", "reforco": "#f3ead9", "detalhe": "#efe3cc", "cadarco": "#efe3cc", "sola": "#efe3cc", "solado": "#6b5548", "textura": "#6b5548"}', 372),
  ('ts-shy-pink-inf', 'Air Jordan 1 Low “Shy Pink” Infantil', 'Jordan x Travis Scott', 'Jordan', 'baixo', 2900, '#f8e6ea', '{"base": "#f3e8d2", "reforco": "#f1dfc0", "detalhe": "#eeb4c8", "cadarco": "#f3e8d2", "sola": "#f1e3c4", "solado": "#eeb4c8", "textura": "#f7f1e6"}', 373),
  ('ts-reverse-mocha-inf', 'Air Jordan 1 Low “Reverse Mocha” Infantil', 'Jordan x Travis Scott', 'Jordan', 'baixo', 4900, '#e9dfd3', '{"base": "#f3ead9", "reforco": "#f3ead9", "detalhe": "#efe3cc", "cadarco": "#efe3cc", "sola": "#efe3cc", "solado": "#6b5548", "textura": "#6b5548"}', 374),
  ('ts-velvet-inf', 'Air Jordan 1 Low “Velvet Brown” Infantil', 'Jordan x Travis Scott', 'Jordan', 'baixo', 3900, '#e6d9ce', '{"base": "#4a382e", "reforco": "#4a382e", "detalhe": "#1c1a19", "cadarco": "#6d5a4c", "sola": "#3b2c24", "solado": "#3b2c24", "textura": "#4a382e"}', 375),
  ('sandy-whisper', 'XT-Whisper “Fairy Tale”', 'Salomon x Sandy Liang', 'Salomon', 'baixo', 3900, '#f3e6ee', '{"base": "#e9dfe6", "reforco": "#c9ccd4", "detalhe": "#f4cfdc", "cadarco": "#ffffff", "sola": "#f7f4f5", "solado": "#bfc4cd", "textura": "#dfe3ea"}', 380),
  ('amm-aj3', 'Air Jordan 3 “While You Were Sleeping”', 'Jordan x A Ma Maniére', 'Jordan', 'alto', 2500, '#e4dfe6', '{"base": "#1d1c1f", "reforco": "#39363d", "detalhe": "#1d1c1f", "cadarco": "#2a282d", "sola": "#8a8790", "solado": "#4a3a52", "textura": "#5b5561"}', 390),
  ('amm-aj5', 'Air Jordan 5 “Dawn”', 'Jordan x A Ma Maniére', 'Jordan', 'alto', 2900, '#e2e6ea', '{"base": "#d9d8d2", "reforco": "#b9c4cc", "detalhe": "#1d1d20", "cadarco": "#f1ece0", "sola": "#f1ece0", "solado": "#a9bccb", "textura": "#c8d3da"}', 400),
  ('ts-pink', 'Air Jordan 1 Low “Tropical Pink”', 'Jordan x Travis Scott', 'Jordan', 'baixo', 4900, '#f8e2e6', '{"base": "#f5f0e3", "reforco": "#f2b3bf", "detalhe": "#f5f0e3", "cadarco": "#f5f0e3", "sola": "#f5f0e3", "solado": "#f2b3bf", "textura": "#f8d5db"}', 410),
  ('versace-taichi', 'TAI-CHI Sakura', 'Onitsuka Tiger x Versace', 'Onitsuka Tiger', 'baixo', 9900, '#e3e8dd', '{"base": "#6f8a5f", "reforco": "#5c774d", "detalhe": "#6f8a5f", "cadarco": "#e7dfc9", "sola": "#f3ecdb", "solado": "#c79a4a", "textura": "#89a279"}', 420),
  ('celine-freestyle', 'Freestyle Lo', 'Reebok x Celine', 'Reebok', 'baixo', 9900, '#ecdcdc', '{"base": "#5a1a22", "reforco": "#4c141b", "detalhe": "#5a1a22", "cadarco": "#6b232c", "sola": "#f6f1e6", "solado": "#e8ddc9", "textura": "#65202a"}', 430),
  ('jil-kstreet', 'K-Street', 'Puma x Jil Sander', 'Puma', 'baixo', 6900, '#dfe2ea', '{"base": "#1f2a44", "reforco": "#18213a", "detalhe": "#1f2a44", "cadarco": "#27345a", "sola": "#efe6d2", "solado": "#b58a57", "textura": "#2a3757"}', 440),
  ('ovo-aj4', 'Air Jordan 4 “Raptors”', 'Jordan x Drake OVO', 'Jordan', 'alto', 6900, '#e6dfec', '{"base": "#1a1a1d", "reforco": "#232327", "detalhe": "#1a1a1d", "cadarco": "#2a2a2e", "sola": "#c3202c", "solado": "#4c2f7a", "textura": "#37373c"}', 450),
  ('tr-aj5', 'Air Jordan 5 “Ice Blue”', 'Jordan x Trophy Room', 'Jordan', 'alto', 6900, '#dcebf2', '{"base": "#a9d2e4", "reforco": "#94c3d8", "detalhe": "#a9d2e4", "cadarco": "#f4efe2", "sola": "#f7f3e8", "solado": "#cde4ec", "textura": "#bfe0ee"}', 460),
  ('und-aj4', 'Air Jordan 4 “Undefeated”', 'Jordan x Undefeated', 'Jordan', 'alto', 3900, '#e3e6da', '{"base": "#4a5a3f", "reforco": "#3d4b34", "detalhe": "#17171a", "cadarco": "#e8762c", "sola": "#f1ead9", "solado": "#17171a", "textura": "#5b6c4e"}', 470),
  ('ns-aj4', 'Air Jordan 4 “Brick by Brick”', 'Jordan x Nigel Sylvester', 'Jordan', 'alto', 6900, '#f5ddd0', '{"base": "#c4482a", "reforco": "#b03c21", "detalhe": "#c4482a", "cadarco": "#f1e6d3", "sola": "#f3e8d5", "solado": "#b03c21", "textura": "#d25a3a"}', 480),
  ('gta-af1-preto', 'Air Force 1 Low “GTA VI Black”', 'Nike x Travis Scott x Rockstar Games', 'Nike', 'baixo', 5900, '#f3c9dc', '{"base": "#1b1a1c", "reforco": "#141315", "detalhe": "#1b1a1c", "cadarco": "#141315", "sola": "#141315", "solado": "#141315", "textura": "#f2599c"}', 515),
  ('gta-af1', 'Air Force 1 Low “GTA VI White”', 'Nike x Travis Scott x Rockstar Games', 'Nike', 'baixo', 5900, '#fae0ec', '{"base": "#ffffff", "reforco": "#f6f6f6", "detalhe": "#ffffff", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#f2599c", "textura": "#fbd3e4"}', 520),
  ('ts-phantom', 'Air Jordan 1 Low “Black Phantom”', 'Jordan x Travis Scott', 'Jordan', 'baixo', 12900, '#dededf', '{"base": "#1b1b1d", "reforco": "#151517", "detalhe": "#1b1b1d", "cadarco": "#f1f1ee", "sola": "#1b1b1d", "solado": "#151517", "textura": "#222225"}', 500),
  ('ts-high', 'Air Jordan 1 High “Mocha”', 'Jordan x Travis Scott', 'Jordan', 'alto', 14900, '#e8dccf', '{"base": "#f4eee1", "reforco": "#5a3d2b", "detalhe": "#17171a", "cadarco": "#f4eee1", "sola": "#f4eee1", "solado": "#5a3d2b", "textura": "#f4eee1"}', 510);

insert into public.estoque (produto_id, tamanho, quantidade) values
  ('air-yeezy', '41', 1), ('air-yeezy', '42', 1), ('air-yeezy', '43', 1),
  ('mca-af1', '41', 1), ('mca-af1', '42', 1),
  ('nike-mag', '42', 1),
  ('skepta-97', '40', 1), ('skepta-97', '41', 1), ('skepta-97', '43', 1),
  ('cojp-aj1', '40', 1), ('cojp-aj1', '42', 1), ('cojp-aj1', '43', 1),
  ('supreme-blazer', '41', 1), ('supreme-blazer', '42', 1),
  ('afew-koi', '41', 1), ('afew-koi', '43', 1),
  ('nigo-preto', '39', 1), ('nigo-preto', '40', 1), ('nigo-preto', '41', 1), ('nigo-preto', '42', 1),
  ('don-af1', '41', 1), ('don-af1', '42', 1), ('don-af1', '44', 1),
  ('staple-dunk', '42', 1), ('staple-dunk', '43', 1),
  ('nigo-branco', '38', 1), ('nigo-branco', '39', 1), ('nigo-branco', '40', 1),
  ('ye-red', '41', 1), ('ye-red', '42', 1),
  ('lv-af1', '41', 1), ('lv-af1', '42', 1), ('lv-af1', '43', 1),
  ('dior-aj1', '42', 1), ('dior-aj1', '44', 1),
  ('ow-aj1', '40', 1), ('ow-aj1', '42', 1), ('ow-aj1', '43', 1),
  ('ts-aj1', '39', 1), ('ts-aj1', '40', 1), ('ts-aj1', '41', 1), ('ts-aj1', '42', 1), ('ts-aj1', '43', 1),
  ('lv-don', '41', 1), ('lv-don', '43', 1),
  ('ye-zen', '42', 1), ('ye-zen', '43', 1),
  ('tif-af1', '40', 1), ('tif-af1', '41', 1), ('tif-af1', '42', 1), ('tif-af1', '43', 1),
  ('ts-frag', '40', 1), ('ts-frag', '42', 1), ('ts-frag', '44', 1),
  ('sb-freddy', '41', 1),
  ('bj-dunk', '41', 1), ('bj-dunk', '42', 1), ('bj-dunk', '44', 1),
  ('gucci-gaz', '38', 1), ('gucci-gaz', '39', 1), ('gucci-gaz', '40', 1), ('gucci-gaz', '41', 1),
  ('prada-ss', '39', 1), ('prada-ss', '41', 1), ('prada-ss', '42', 1), ('prada-ss', '43', 1), ('prada-ss', '44', 1),
  ('prada-downtown', '39', 1), ('prada-downtown', '40', 1), ('prada-downtown', '41', 1), ('prada-downtown', '42', 1), ('prada-downtown', '43', 1),
  ('miu-530', '35', 1), ('miu-530', '36', 1), ('miu-530', '37', 1), ('miu-530', '38', 1),
  ('loewe-cloudtilt', '40', 1), ('loewe-cloudtilt', '41', 1), ('loewe-cloudtilt', '42', 1), ('loewe-cloudtilt', '43', 1),
  ('mm6-cross', '39', 1), ('mm6-cross', '40', 1), ('mm6-cross', '42', 1), ('mm6-cross', '43', 1),
  ('wb-samba', '38', 1), ('wb-samba', '39', 1), ('wb-samba', '41', 1), ('wb-samba', '42', 1),
  ('cb-quantum', '34', 1), ('cb-quantum', '35', 1), ('cb-quantum', '36', 1), ('cb-quantum', '37', 1),
  ('jfg-9060', '39', 1), ('jfg-9060', '40', 1), ('jfg-9060', '41', 1), ('jfg-9060', '42', 1), ('jfg-9060', '43', 1),
  ('amm-aj4', '39', 1), ('amm-aj4', '41', 1), ('amm-aj4', '42', 1), ('amm-aj4', '43', 1),
  ('ow-aj4', '38', 1), ('ow-aj4', '39', 1), ('ow-aj4', '40', 1),
  ('ow-dunk50', '41', 1), ('ow-dunk50', '42', 1), ('ow-dunk50', '43', 1),
  ('ts-aj6', '40', 1), ('ts-aj6', '41', 1), ('ts-aj6', '42', 1), ('ts-aj6', '43', 1), ('ts-aj6', '44', 1),
  ('ts-aj4', '41', 1), ('ts-aj4', '42', 1), ('ts-aj4', '43', 1),
  ('ts-frag-low', '40', 1), ('ts-frag-low', '41', 1), ('ts-frag-low', '42', 1), ('ts-frag-low', '43', 1),
  ('ts-velvet', '39', 1), ('ts-velvet', '41', 1), ('ts-velvet', '42', 1), ('ts-velvet', '43', 1),
  ('ts-olive', '39', 1), ('ts-olive', '40', 1), ('ts-olive', '41', 1), ('ts-olive', '42', 1), ('ts-olive', '44', 1),
  ('ts-shy-pink', '39', 1), ('ts-shy-pink', '40', 1), ('ts-shy-pink', '41', 1), ('ts-shy-pink', '42', 1), ('ts-shy-pink', '43', 1),
  ('ts-reverse-mocha', '39', 1), ('ts-reverse-mocha', '41', 1), ('ts-reverse-mocha', '43', 1),
  ('ts-shy-pink-inf', '27', 1), ('ts-shy-pink-inf', '28', 1), ('ts-shy-pink-inf', '30', 1), ('ts-shy-pink-inf', '31', 1), ('ts-shy-pink-inf', '33', 1),
  ('ts-reverse-mocha-inf', '27', 1), ('ts-reverse-mocha-inf', '29', 1), ('ts-reverse-mocha-inf', '30', 1), ('ts-reverse-mocha-inf', '32', 1),
  ('ts-velvet-inf', '20', 1), ('ts-velvet-inf', '22', 1), ('ts-velvet-inf', '23', 1), ('ts-velvet-inf', '25', 1), ('ts-velvet-inf', '26', 1),
  ('sandy-whisper', '34', 1), ('sandy-whisper', '35', 1), ('sandy-whisper', '36', 1), ('sandy-whisper', '37', 1),
  ('amm-aj3', '34', 1), ('amm-aj3', '35', 1), ('amm-aj3', '36', 1), ('amm-aj3', '37', 1), ('amm-aj3', '38', 1),
  ('amm-aj5', '35', 1), ('amm-aj5', '36', 1), ('amm-aj5', '37', 1), ('amm-aj5', '39', 1),
  ('ts-pink', '35', 1), ('ts-pink', '36', 1), ('ts-pink', '38', 1), ('ts-pink', '40', 1), ('ts-pink', '42', 1),
  ('versace-taichi', '35', 1), ('versace-taichi', '36', 1), ('versace-taichi', '37', 1), ('versace-taichi', '38', 1), ('versace-taichi', '40', 1), ('versace-taichi', '42', 1),
  ('celine-freestyle', '35', 1), ('celine-freestyle', '36', 1), ('celine-freestyle', '37', 1), ('celine-freestyle', '39', 1), ('celine-freestyle', '41', 1), ('celine-freestyle', '43', 1),
  ('jil-kstreet', '37', 1), ('jil-kstreet', '39', 1), ('jil-kstreet', '41', 1), ('jil-kstreet', '43', 1),
  ('ovo-aj4', '41', 1), ('ovo-aj4', '42', 1), ('ovo-aj4', '43', 1), ('ovo-aj4', '44', 1),
  ('tr-aj5', '40', 1), ('tr-aj5', '42', 1), ('tr-aj5', '43', 1),
  ('und-aj4', '40', 1), ('und-aj4', '41', 1), ('und-aj4', '42', 1), ('und-aj4', '43', 1),
  ('ns-aj4', '40', 1), ('ns-aj4', '41', 1), ('ns-aj4', '42', 1), ('ns-aj4', '43', 1), ('ns-aj4', '44', 1),
  ('gta-af1-preto', '40', 1), ('gta-af1-preto', '41', 1), ('gta-af1-preto', '42', 1), ('gta-af1-preto', '43', 1),
  ('gta-af1', '40', 1), ('gta-af1', '41', 1), ('gta-af1', '42', 1), ('gta-af1', '43', 1),
  ('ts-phantom', '41', 1), ('ts-phantom', '42', 1), ('ts-phantom', '43', 1),
  ('ts-high', '41', 1), ('ts-high', '42', 1), ('ts-high', '44', 1);

commit;
