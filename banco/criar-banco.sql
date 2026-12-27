-- Banco de dados da loja Rarus Storie (Supabase / PostgreSQL).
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
  destaque boolean not null default false,
  ativo boolean not null default true,
  -- Menor primeiro na loja. Em Novidades, a ordem é a inversa.
  ordem integer not null default 1000,
  criado_em timestamptz not null default now()
);

-- Uma linha por tamanho de cada tênis. Acessórios usam o tamanho 'Único'. A quantidade nunca fica negativa,
-- então o último par não pode ser vendido duas vezes.
create table public.estoque (
  produto_id text not null references public.produtos (id) on update cascade on delete cascade,
  tamanho text not null check (tamanho in ('38', '39', '40', '41', '42', '43', '44', 'Único')),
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
  ('Nike'), ('Jordan'), ('adidas'), ('Louis Vuitton'),
  ('Meias'), ('Ecobags'), ('Chaveiros');

insert into public.produtos (id, nome, colab, marca, cano, preco, fundo, cores, destaque, ordem) values
  ('ye-red', 'Air Yeezy 2 “Red October”', 'Nike x Kanye West', 'Nike', 'alto', 78000, '#f0d3d0', '{"base": "#c4161c", "reforco": "#a80f16", "detalhe": "#c4161c", "cadarco": "#d8232a", "sola": "#c4161c", "solado": "#a80f16", "textura": "#8f0c12"}', true, 10),
  ('lv-af1', 'Air Force 1 Low', 'Nike x Louis Vuitton', 'Nike', 'baixo', 48000, '#f1e4cd', '{"base": "#c79a63", "reforco": "#6b4426", "detalhe": "#e9d3ae", "cadarco": "#ffffff", "sola": "#f7f3ea", "solado": "#6b4426", "textura": "url(#pchk)"}', true, 20),
  ('dior-aj1', 'Air Jordan 1 High', 'Jordan x Dior', 'Jordan', 'alto', 65000, '#dfe5ea', '{"base": "#ffffff", "reforco": "#a9b4c0", "detalhe": "#ffffff", "cadarco": "#a9b4c0", "sola": "#ffffff", "solado": "#b9c6d2", "textura": "url(#pdot)"}', true, 30),
  ('ow-aj1', 'Air Jordan 1 “Chicago”', 'Jordan x Off-White', 'Jordan', 'alto', 42000, '#f3d5d2', '{"base": "#ffffff", "reforco": "#c8202c", "detalhe": "#ffffff", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#c8202c", "textura": "#15151a"}', false, 40),
  ('ts-aj1', 'Air Jordan 1 Low', 'Jordan x Travis Scott', 'Jordan', 'baixo', 12000, '#e2d6c5', '{"base": "#f3ead9", "reforco": "#6b4a35", "detalhe": "#1c1a19", "cadarco": "#f3ead9", "sola": "#f3ead9", "solado": "#6b4a35", "textura": "#f3ead9"}', false, 50),
  ('lv-don', 'Don', 'Louis Vuitton x Kanye West', 'Louis Vuitton', 'alto', 45000, '#eadfd3', '{"base": "#efe6d8", "reforco": "#b08a5e", "detalhe": "#efe6d8", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#b08a5e", "textura": "#e3d3bb"}', false, 60),
  ('ye-zen', 'Air Yeezy 1 “Zen Grey”', 'Nike x Kanye West', 'Nike', 'alto', 35000, '#e4e2dd', '{"base": "#b9b6ae", "reforco": "#8f8c86", "detalhe": "#d6d3cb", "cadarco": "#e9e6de", "sola": "#e9e6de", "solado": "#f0b7bd", "textura": "#77746f"}', false, 70),
  ('tif-af1', 'Air Force 1 Low “1837”', 'Nike x Tiffany & Co.', 'Nike', 'baixo', 9500, '#c9ece7', '{"base": "#1b1b1d", "reforco": "#1b1b1d", "detalhe": "#1b1b1d", "cadarco": "#74d1c6", "sola": "#1b1b1d", "solado": "#1b1b1d", "textura": "#74d1c6"}', false, 80),
  ('ts-frag', 'Air Jordan 1 High', 'Jordan x Travis Scott x Fragment', 'Jordan', 'alto', 24000, '#d6dff0', '{"base": "#ffffff", "reforco": "#1f4fa3", "detalhe": "#17171a", "cadarco": "#ffffff", "sola": "#f6f1e4", "solado": "#1f4fa3", "textura": "#17171a"}', false, 90),
  ('bj-dunk', 'SB Dunk Low “Chunky Dunky”', 'Nike x Ben & Jerry’s', 'Nike', 'baixo', 15000, '#cfe8f5', '{"base": "#ffffff", "reforco": "#3aa0d8", "detalhe": "#f7c92e", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#5ea83c", "textura": "url(#pcow)"}', false, 100),
  ('gucci-gaz', 'Gazelle', 'adidas x Gucci', 'adidas', 'baixo', 7500, '#d3e2d8', '{"base": "#1f5a43", "reforco": "#1f5a43", "detalhe": "#b5232f", "cadarco": "#f4ead2", "sola": "#f4ead2", "solado": "#b98a52", "textura": "url(#pdot)"}', false, 110),
  ('prada-ss', 'Superstar', 'adidas x Prada', 'adidas', 'baixo', 6900, '#e6e6e6', '{"base": "#ffffff", "reforco": "#ececec", "detalhe": "#ffffff", "cadarco": "#ffffff", "sola": "#ffffff", "solado": "#dcdcdc", "textura": "#17171a"}', false, 120);

insert into public.estoque (produto_id, tamanho, quantidade) values
  ('ye-red', '41', 1), ('ye-red', '42', 1),
  ('lv-af1', '41', 1), ('lv-af1', '42', 1), ('lv-af1', '43', 1),
  ('dior-aj1', '42', 1), ('dior-aj1', '44', 1),
  ('ow-aj1', '40', 1), ('ow-aj1', '42', 1), ('ow-aj1', '43', 1),
  ('ts-aj1', '39', 1), ('ts-aj1', '40', 1), ('ts-aj1', '41', 1), ('ts-aj1', '42', 1), ('ts-aj1', '43', 1),
  ('lv-don', '41', 1), ('lv-don', '43', 1),
  ('ye-zen', '42', 1), ('ye-zen', '43', 1),
  ('tif-af1', '40', 1), ('tif-af1', '41', 1), ('tif-af1', '42', 1), ('tif-af1', '43', 1),
  ('ts-frag', '40', 1), ('ts-frag', '42', 1), ('ts-frag', '44', 1),
  ('bj-dunk', '41', 1), ('bj-dunk', '42', 1), ('bj-dunk', '44', 1),
  ('gucci-gaz', '38', 1), ('gucci-gaz', '39', 1), ('gucci-gaz', '40', 1), ('gucci-gaz', '41', 1),
  ('prada-ss', '39', 1), ('prada-ss', '41', 1), ('prada-ss', '42', 1), ('prada-ss', '43', 1), ('prada-ss', '44', 1);

commit;
