// Menu da loja. Cada item vira uma página com os tênis que têm todas as palavras do nome.
// Grupos com "marca" mostram só os tênis dessa marca, que precisa ter o mesmo nome no banco de dados.
const COLABS_MENU = [
  { nome: 'Grifes', itens: ['Louis Vuitton', 'Dior', 'Off-White', 'Gucci', 'Prada', 'Miu Miu', 'Celine', 'Versace', 'Jil Sander', 'Loewe', 'Maison Margiela', 'Tiffany & Co.'] },
  { nome: 'Artistas e criadores', itens: ['Kanye West', 'Travis Scott', 'Fragment', 'Wales Bonner', 'A Ma Maniére', 'Joe Freshgoods', 'Cecilie Bahnsen', 'Sandy Liang', 'Supreme', 'Skepta', 'Nigo', 'Staple'] },
  { nome: 'Nike', marca: 'Nike', itens: ['Air Yeezy', 'Air Force 1', 'Air Max', 'SB Dunk', 'Mag'] },
  { nome: 'Air Jordan', marca: 'Jordan', itens: ['Air Jordan 1 High', 'Air Jordan 1 Low', 'Air Jordan 3', 'Air Jordan 4', 'Air Jordan 5', 'Air Jordan 6'] },
  { nome: 'Adidas', marca: 'adidas', itens: ['Gazelle', 'Samba', 'Superstar'] },
  { nome: 'Outras marcas', itens: ['New Balance', 'Asics', 'Salomon', 'On', 'Onitsuka Tiger', 'Puma', 'Reebok'] }
];

// Os pares do carrossel principal, pelo id, na ordem em que passam.
const CAPA = ['dior-aj1', 'lv-af1', 'ts-aj1'];
const SEGUNDOS_POR_PAR = 5;

// Linhas em destaque na página inicial, logo depois do carrossel. "pares" são os ids, na ordem.
const LINHAS_DESTAQUE = [
  {
    titulo: 'Travis Scott x Air Jordan 1 Low',
    texto: 'A linha do Swoosh invertido, em tamanhos adultos e infantis.',
    colecao: 'Travis Scott',
    pares: ['ts-reverse-mocha', 'ts-shy-pink', 'ts-olive', 'ts-velvet', 'ts-frag-low', 'ts-reverse-mocha-inf', 'ts-shy-pink-inf', 'ts-velvet-inf']
  },
  {
    titulo: 'Nike SB Dunk Low',
    texto: 'O tênis de skate que virou peça de coleção.',
    colecao: 'SB Dunk',
    pares: ['sb-freddy', 'staple-dunk', 'bj-dunk']
  }
];

// Colabs que aparecem em cartões grandes na página inicial.
const COLABS_VITRINE = ['Louis Vuitton', 'Kanye West', 'Dior', 'Travis Scott', 'Off-White', 'Tiffany & Co.'];

// Faixa preta da página inicial. Só aparece quando a loja tem um par dessa colab.
const COLAB_DESTAQUE = {
  nome: 'Kanye West',
  titulo: 'Nike x Kanye West',
  texto: 'Do primeiro Air Yeezy, em 2009, ao “Red October”, em 2014.'
};

const ACESSORIOS_MENU = ['Meias', 'Ecobags', 'Chaveiros'];

const palavras = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
const slug = (texto) => palavras(texto).join('-');

// "Low" e "High" também valem pelo cano, porque nem todo nome traz a palavra.
const palavrasDoTenis = (p) => new Set([...palavras(`${p.marca} ${p.nome} ${p.colab}`), p.cano === 'alto' ? 'high' : 'low']);

const COLECOES = {
  todos: { titulo: 'Todas as colabs', filtro: () => true },
  novidades: { titulo: 'Novidades', filtro: () => true, inverter: true },
  'do-34-ao-37': { titulo: 'Tamanhos do 34 ao 37', filtro: (p) => p.tamanhos.some((t) => t >= '34' && t <= '37') },
  acessorios: { titulo: `Acessórios ${CONFIG.marca}`, filtro: (p) => ACESSORIOS_MENU.includes(p.marca) }
};
ACESSORIOS_MENU.forEach((a) => { COLECOES[slug(a)] = { titulo: a, filtro: (p) => p.marca === a }; });
COLABS_MENU.forEach(({ nome, marca, itens }) => {
  const daColab = (item) => {
    const alvo = palavras(item);
    return (p) => { const tem = palavrasDoTenis(p); return (!marca || p.marca === marca) && alvo.every((x) => tem.has(x)); };
  };
  const filtros = itens.map(daColab);
  itens.forEach((item, i) => { COLECOES[slug(item)] = { titulo: item, filtro: filtros[i] }; });
  COLECOES[slug(nome)] = { titulo: nome, filtro: marca ? (p) => p.marca === marca : (p) => filtros.some((f) => f(p)) };
});
