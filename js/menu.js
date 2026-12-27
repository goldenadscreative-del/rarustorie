// Menu da loja. Cada modelo vira uma página com os tênis que têm todas as palavras do nome.
const MARCAS_MENU = [
  { nome: 'Adidas', marca: 'adidas', modelos: ['Adidas Adistar', 'Adidas Ballerina', 'Adidas Bad Bunny', 'Adidas Samba Jane', 'Adidas Campus', 'Adidas Gazelle', 'Adidas Handball Spezial', 'Adidas Samba', 'Adidas Sambae', 'Adidas Superstar', 'Adidas Taekwondo', 'Adidas Tokyo', 'Adidas SL 72'] },
  { nome: 'Asics', marca: 'Asics', modelos: [] },
  { nome: 'Air Jordan', marca: 'Jordan', modelos: ['Jordan 1 Low', 'Jordan 1 Mid', 'Jordan 1 High', 'Jordan 3', 'Jordan 4'] },
  { nome: 'New Balance', marca: 'New Balance', modelos: ['New Balance 530', 'New Balance 550', 'New Balance 740', 'New Balance 1000', 'New Balance 9060', 'New Balance 1906L', 'New Balance 204L', 'New Balance 2002R'] },
  { nome: 'Nike', marca: 'Nike', modelos: ['Nike Air Force 1', 'Nike Air Max 1', 'Nike Air Max 90', 'Nike Air Max 95', 'Nike Cortez', 'Nike Dunk Low', 'Nike Sacai', 'Nike Jacquemus', 'Nike Vomero', 'Nike Mind 001', 'Nike Mind 002'] },
  { nome: 'Onitsuka Tiger', marca: 'Onitsuka Tiger', modelos: ['Onitsuka Tiger California 78', 'Onitsuka Tiger Corsair', 'Onitsuka Tiger Mexico 66', 'Onitsuka Tiger Mexico 66 SD', 'Onitsuka Tiger Mexico 66 Sabot', 'Onitsuka Tiger Moage', 'Onitsuka Tiger Tsunahiki'] },
  { nome: 'Puma', marca: 'Puma', modelos: ['Puma Speedcat'] },
  { nome: 'Salomon', marca: 'Salomon', modelos: ['Salomon XT-6'] },
  { nome: 'On Running', marca: 'On Running', modelos: ['On Running Cloudsurfer', 'On Running Cloudtilt', 'On Running Cloud 6', 'On Running Cloudmonster', 'On Running Cloudnova', 'On Running The Roger', 'On Running Loewe'] },
  { nome: 'Yeezy', marca: 'Yeezy', modelos: [] }
];

const ACESSORIOS_MENU = ['Meias', 'Ecobags', 'Chaveiros'];

const palavras = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
const slug = (texto) => palavras(texto).join('-');

// "Low" e "High" também valem pelo cano, porque nem todo nome traz a palavra.
const palavrasDoTenis = (p) => new Set([...palavras(`${p.marca} ${p.nome} ${p.colab}`), p.cano === 'alto' ? 'high' : 'low']);

const COLECOES = {
  todos: { titulo: 'Todos os tênis', filtro: () => true },
  'mais-vendidos': { titulo: 'Mais vendidos', filtro: () => true },
  novidades: { titulo: 'Novidades', filtro: () => true, inverter: true },
  acessorios: { titulo: `Acessórios ${CONFIG.marca}`, filtro: (p) => ACESSORIOS_MENU.includes(p.marca) }
};
ACESSORIOS_MENU.forEach((a) => { COLECOES[slug(a)] = { titulo: a, filtro: (p) => p.marca === a }; });
MARCAS_MENU.forEach((m) => {
  COLECOES[slug(m.nome)] = { titulo: m.nome, filtro: (p) => p.marca === m.marca };
  m.modelos.forEach((modelo) => {
    const alvo = palavras(modelo);
    COLECOES[slug(modelo)] = {
      titulo: modelo,
      filtro: (p) => { const tem = palavrasDoTenis(p); return p.marca === m.marca && alvo.every((x) => tem.has(x)); }
    };
  });
});
