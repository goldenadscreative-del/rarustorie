const FILTROS = ['Todos', 'Nike', 'Jordan', 'adidas', 'Cano alto', 'Cano baixo'];
const CHAVE_SACOLA = 'rarustorie-sacola';
const tela = document.getElementById('tela');
const busca = document.getElementById('busca');

const formatoPreco = new Intl.NumberFormat(CONFIG.idioma, { style: 'currency', currency: CONFIG.moeda, trailingZeroDisplay: 'stripIfInteger' });
const preco = (valor) => formatoPreco.format(valor);
const porId = (id) => PRODUTOS.find((p) => p.id === id);

let PRODUTOS = [];
let sacola = [];
let ordem = 'destaques';

function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function lerSacola() {
  try {
    const itens = JSON.parse(localStorage.getItem(CHAVE_SACOLA)) || [];
    return itens.filter((i) => porId(i.id)?.tamanhos.includes(i.tamanho));
  } catch {
    return [];
  }
}

function salvarSacola() {
  try { localStorage.setItem(CHAVE_SACOLA, JSON.stringify(sacola)); } catch { /* navegador sem armazenamento */ }
  document.getElementById('sacola-n').textContent = sacola.length;
}

const imagem = (p) => p.foto
  ? `<img src="${escapar(p.foto)}" alt="${escapar(`${p.colab} ${p.nome}`)}">`
  : desenharTenis(p);

const cartao = (p) => `
  <a class="cartao" href="#/tenis/${p.id}">
    <span class="quadro" style="background:${p.fundo}">${imagem(p)}</span>
    <strong>${escapar(p.nome)}</strong>
    <span class="suave">${escapar(p.colab)}</span>
    <strong class="valor">${preco(p.preco)}</strong>
  </a>`;

const linkFiltro = (f) => `#/lista/${encodeURIComponent(f)}`;

function passaNoFiltro(p, filtro) {
  if (filtro === 'Todos') return true;
  if (filtro === 'Cano alto') return p.cano === 'alto';
  if (filtro === 'Cano baixo') return p.cano === 'baixo';
  return p.marca === filtro;
}

function telaAviso(titulo, texto) {
  tela.innerHTML = `<section class="faixa"><h1>${titulo}</h1><p>${texto}</p></section>`;
}

function telaInicio() {
  if (!PRODUTOS.length) {
    telaAviso('Nenhum par à venda agora', 'Volte em breve para ver as novidades.');
    return;
  }
  const marcados = PRODUTOS.filter((p) => p.destaque);
  const [destaque, ...outros] = marcados.length ? marcados : PRODUTOS;
  const emDestaque = outros.slice(0, 4);
  const canoAlto = PRODUTOS.find((p) => p.cano === 'alto');
  const canoBaixo = PRODUTOS.findLast((p) => p.cano === 'baixo');
  tela.innerHTML = `
    <section class="capa">
      <div class="capa-texto">
        <h1>Quase impossível de achar</h1>
        <p>Colabs e edições limitadas das marcas que você já conhece, em um só lugar.</p>
        <div class="acoes">
          <a class="botao" href="${linkFiltro('Todos')}">Ver todos os pares</a>
          <a class="botao claro" href="#/tenis/${destaque.id}">Ver este tênis</a>
        </div>
      </div>
      <div class="capa-imagem">${imagem(destaque)}</div>
    </section>
    ${emDestaque.length ? `<section class="faixa"><h2>Em destaque</h2><div class="grade">${emDestaque.map(cartao).join('')}</div></section>` : ''}
    <section class="dupla">
      <a class="bloco vermelho" href="${linkFiltro('Cano alto')}"><h2>Cano alto</h2>${canoAlto ? imagem(canoAlto) : ''}<span>Ver modelos</span></a>
      <a class="bloco agua" href="${linkFiltro('Cano baixo')}"><h2>Cano baixo</h2>${canoBaixo ? imagem(canoBaixo) : ''}<span>Ver modelos</span></a>
    </section>
    <section class="faixa"><h2>Compre por marca</h2><div class="marcas">${['Nike', 'Jordan', 'adidas'].map((m) => `
      <a href="${linkFiltro(m)}"><strong>${m}</strong><span>${PRODUTOS.filter((p) => p.marca === m).length} pares</span></a>`).join('')}</div></section>
    <section class="faixa escura"><div class="pedido">
      <div><h2>Não achou o seu?</h2><p>Diga qual par você procura e o seu tamanho. A loja avisa quando encontrar.</p></div>
      <form id="form-pedido">
        <label for="pedido">Modelo e tamanho</label>
        <input id="pedido" placeholder="Ex.: Air Jordan 1 High, 42" autocomplete="off">
        <button class="botao destaque">Pedir este par</button>
        <p role="status" id="pedido-aviso"></p>
      </form>
    </div></section>`;
  document.getElementById('form-pedido').addEventListener('submit', (e) => {
    e.preventDefault();
    const campo = document.getElementById('pedido');
    const temTexto = campo.value.trim() !== '';
    document.getElementById('pedido-aviso').textContent = temTexto
      ? 'Nesta prévia, o pedido não é enviado.'
      : 'Escreva o modelo que você procura.';
    if (temTexto) campo.value = '';
  });
}

function telaLista(filtro) {
  const termo = busca.value.trim().toLowerCase();
  const lista = PRODUTOS.filter((p) => passaNoFiltro(p, filtro) && `${p.nome} ${p.colab}`.toLowerCase().includes(termo));
  if (ordem === 'menor') lista.sort((a, b) => a.preco - b.preco);
  if (ordem === 'maior') lista.sort((a, b) => b.preco - a.preco);
  const titulo = termo ? 'Busca' : filtro === 'Todos' ? 'Todos os pares' : filtro;
  tela.innerHTML = `
    <section class="faixa">
      <h1>${titulo} (${lista.length})</h1>
      <div class="filtros">
        ${FILTROS.map((f) => `<a href="${linkFiltro(f)}"${f === filtro ? ' aria-current="true"' : ''}>${f}</a>`).join('')}
        <label for="ordem">Ordenar</label>
        <select id="ordem">${[['destaques', 'Destaques'], ['menor', 'Menor preço'], ['maior', 'Maior preço']].map(([v, t]) => `<option value="${v}"${v === ordem ? ' selected' : ''}>${t}</option>`).join('')}</select>
      </div>
      ${lista.length ? `<div class="grade">${lista.map(cartao).join('')}</div>` : '<p>Nenhum par encontrado. Tente outra marca ou limpe a busca.</p>'}
    </section>`;
  document.getElementById('ordem').addEventListener('change', (e) => { ordem = e.target.value; telaLista(filtro); });
}

function telaProduto(p) {
  let tamanho = '';
  tela.innerHTML = `
    <div class="produto">
      <div class="produto-imagem" style="background:${p.fundo}">${imagem(p)}</div>
      <div class="produto-info">
        <p class="suave">${escapar(p.colab)}</p>
        <h1>${escapar(p.nome)}</h1>
        <p class="produto-preco">${preco(p.preco)}</p>
        <strong id="rotulo-tamanho">Escolha o tamanho (BR)</strong>
        <div class="tamanhos" role="group" aria-labelledby="rotulo-tamanho">
          ${TAMANHOS.map((t) => `<button type="button" data-t="${t}" aria-pressed="false"${p.tamanhos.includes(t) ? '' : ' disabled'}>${t}</button>`).join('')}
        </div>
        <p role="status" class="erro" id="aviso"></p>
        <button class="botao largo" id="adicionar">Adicionar à sacola</button>
        <details open><summary>Autenticidade</summary><p>[Como você verifica cada par]</p></details>
        <details><summary>Estado e caixa</summary><p>[Novo ou usado, com caixa original, observações]</p></details>
        <details><summary>Entrega e trocas</summary><p>[Prazo, custo de envio e regra de troca]</p></details>
      </div>
    </div>`;
  const aviso = document.getElementById('aviso');
  const botoes = tela.querySelectorAll('.tamanhos button');
  botoes.forEach((b) => b.addEventListener('click', () => {
    tamanho = b.dataset.t;
    aviso.textContent = '';
    botoes.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
  document.getElementById('adicionar').addEventListener('click', () => {
    if (!tamanho) { aviso.textContent = 'Escolha um tamanho antes de adicionar.'; return; }
    sacola.push({ id: p.id, tamanho });
    salvarSacola();
    location.hash = '#/sacola';
  });
}

function telaSacola() {
  if (!sacola.length) {
    tela.innerHTML = `<section class="faixa"><h1>Sacola</h1><p>Sua sacola está vazia.</p><a class="botao" href="${linkFiltro('Todos')}">Ver todos os pares</a></section>`;
    return;
  }
  const total = sacola.reduce((soma, i) => soma + porId(i.id).preco, 0);
  tela.innerHTML = `
    <section class="faixa"><h1>Sacola</h1><div class="sacola">
      <div>${sacola.map((i, n) => { const p = porId(i.id); return `
        <div class="item">
          <span class="quadro" style="background:${p.fundo}">${imagem(p)}</span>
          <div><strong>${escapar(p.nome)}</strong><br>${escapar(p.colab)}<br>Tamanho ${i.tamanho}<br><strong>${preco(p.preco)}</strong></div>
          <button class="link" data-remover="${n}" aria-label="Remover ${escapar(p.nome)}">Remover</button>
        </div>`; }).join('')}</div>
      <div class="resumo">
        <p class="total"><span>Total</span><span>${preco(total)}</span></p>
        <p>Frete calculado no pagamento.</p>
        <button class="botao largo" id="finalizar">Finalizar compra</button>
        <p role="status" id="aviso-pagamento"></p>
      </div>
    </div></section>`;
  tela.querySelectorAll('[data-remover]').forEach((b) => b.addEventListener('click', () => {
    sacola.splice(Number(b.dataset.remover), 1);
    salvarSacola();
    telaSacola();
  }));
  document.getElementById('finalizar').addEventListener('click', () => {
    document.getElementById('aviso-pagamento').textContent = 'O pagamento ainda não está ligado nesta prévia.';
  });
}

function abrirRota() {
  const [rota, valor = ''] = location.hash.replace(/^#\//, '').split('/');
  const parametro = decodeURIComponent(valor);
  if (rota !== 'lista') busca.value = '';
  if (rota === 'lista') telaLista(FILTROS.includes(parametro) ? parametro : 'Todos');
  else if (rota === 'tenis' && porId(parametro)) telaProduto(porId(parametro));
  else if (rota === 'sacola') telaSacola();
  else telaInicio();
  window.scrollTo(0, 0);
}

document.title = `${CONFIG.marca} | Tênis raros`;
document.querySelectorAll('[data-marca]').forEach((el) => { el.textContent = CONFIG.marca; });
document.getElementById('padroes').innerHTML = PADROES_SVG;
document.getElementById('menu').innerHTML = FILTROS.slice(0, 5).map((f) => `<a href="${linkFiltro(f)}">${f}</a>`).join('');
document.getElementById('menu').addEventListener('click', () => { busca.value = ''; });
busca.addEventListener('input', () => {
  if (!PRODUTOS.length) return;
  if (location.hash === linkFiltro('Todos')) telaLista('Todos');
  else location.hash = linkFiltro('Todos');
});

async function iniciar() {
  telaAviso('Carregando', 'Buscando os pares disponíveis.');
  try {
    PRODUTOS = await carregarProdutos();
  } catch (erro) {
    console.error(erro);
    telaAviso('Não foi possível carregar a loja', 'Verifique sua internet e atualize a página.');
    return;
  }
  sacola = lerSacola();
  salvarSacola();
  window.addEventListener('hashchange', abrirRota);
  abrirRota();
}

iniciar();
