const CHAVES = { carrinho: 'rarustorie-sacola', favoritos: 'rarustorie-favoritos' };
const POR_PAGINA = 20;
const ORDENS = {
  selecao: ['Seleção da loja', null],
  az: ['Ordem alfabética, A–Z', (a, b) => nomeCompleto(a).localeCompare(nomeCompleto(b), CONFIG.idioma)],
  za: ['Ordem alfabética, Z–A', (a, b) => nomeCompleto(b).localeCompare(nomeCompleto(a), CONFIG.idioma)],
  ...(CONFIG.mostrarPrecos && {
    menor: ['Preço, ordem crescente', (a, b) => a.preco - b.preco],
    maior: ['Preço, ordem decrescente', (a, b) => b.preco - a.preco]
  })
};

const el = (id) => document.getElementById(id);
const tela = el('tela');
const gaveta = el('gaveta');
const formatoPreco = new Intl.NumberFormat(CONFIG.idioma, { style: 'currency', currency: CONFIG.moeda });
const preco = (valor) => formatoPreco.format(valor);
const porId = (id) => PRODUTOS.find((p) => p.id === id);
const nomeCompleto = (p) => (p.nome.startsWith(p.marca) ? p.nome : `${p.colab || p.marca} ${p.nome}`);
const noPix = (valor) => valor * (1 - CONFIG.descontoPix / 100);
const emBranco = (texto) => escapar(texto || '[a preencher]');

let PRODUTOS = [];
let carrinho = [];
let favoritos = [];
let filtros = {};
let ordem = 'selecao';
let abriuGaveta = null;

function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function ler(chave) {
  try {
    const itens = JSON.parse(localStorage.getItem(chave));
    return Array.isArray(itens) ? itens : [];
  } catch {
    return [];
  }
}

function guardar(chave, itens) {
  try { localStorage.setItem(chave, JSON.stringify(itens)); } catch { /* navegador sem armazenamento */ }
}

// Peças ------------------------------------------------------------------

const imagem = (p, foto = p.foto) => (foto
  ? `<img src="${escapar(foto)}" alt="${escapar(nomeCompleto(p))}" loading="lazy">`
  : desenharTenis(p));

const coracao = (p) => {
  const marcado = favoritos.includes(p.id);
  return `<button class="favorito" data-favorito="${escapar(p.id)}" aria-pressed="${marcado}" aria-label="Lista de desejos: ${escapar(nomeCompleto(p))}">${icone('coracao')}</button>`;
};

const emPromocao = (p) => CONFIG.mostrarPrecos && p.precoAntigo > p.preco;

const precos = (p, classe = '') => (CONFIG.mostrarPrecos ? `
  <p class="preco ${classe}"><strong>${preco(p.preco)}</strong>${emPromocao(p) ? ` <s><span class="oculto">Preço anterior: </span>${preco(p.precoAntigo)}</s>` : ''}</p>` : '');

const cartao = (p) => `
  <article class="cartao">
    <div class="quadro">
      <a href="#/tenis/${escapar(p.id)}" tabindex="-1" aria-hidden="true">${imagem(p)}</a>
      ${emPromocao(p) ? `<span class="selo">${Math.round((1 - p.preco / p.precoAntigo) * 100)}% OFF</span>` : ''}
      ${coracao(p)}
    </div>
    <h3><a href="#/tenis/${escapar(p.id)}"><strong>${escapar(p.colab || p.marca)}</strong> ${escapar(p.nome)}</a></h3>
    ${precos(p)}
  </article>`;

const carrossel = (id, conteudo, classe = '') => `
  <div class="carrossel ${classe}" id="${id}" tabindex="0" role="group" aria-label="Role para o lado">${conteudo}</div>
  <div class="setas">
    <button data-rolar="${id}" data-lado="-1" aria-label="Anterior">${icone('esquerda')}</button>
    <button data-rolar="${id}" data-lado="1" aria-label="Próximo">${icone('direita')}</button>
  </div>`;

const linkRede = () => (CONFIG.contato.instagram
  ? `<a href="https://www.instagram.com/${encodeURIComponent(CONFIG.contato.instagram)}/" target="_blank" rel="noopener" aria-label="Instagram">${icone('instagram')}</a>`
  : '');

// Cabeçalho, rodapé e barra do celular -------------------------------------

function montarMoldura() {
  document.title = `${CONFIG.marca} | Colabs e edições limitadas`;
  el('padroes').innerHTML = PADROES_SVG;
  el('topo').innerHTML = `
    ${CONFIG.previa ? `<p>Site em construção: ${CONFIG.mostrarPrecos ? 'fotos e preços' : 'as fotos'} são exemplos</p>` : ''}
    <div><a href="#/pagina/rastreio">Acompanhe seu pedido</a><a href="#/pagina/ajuda">Ajuda</a><a href="#/pagina/conta">Entrar</a>${linkRede()}</div>`;
  el('cabecalho').innerHTML = `
    <div class="caixa">
      <button class="so-celular" data-abrir="menu" aria-label="Abrir menu">${icone('menu')}</button>
      <a class="logo" href="#/">${escapar(CONFIG.marca)}</a>
      <nav class="so-computador" aria-label="Principal">
        <a href="#/colecao/novidades">Novidades</a>
        <div class="com-painel"><a href="#/colecao/todos">Colabs</a><button aria-expanded="false" aria-controls="painel-colabs" aria-label="Abrir o menu Colabs">${icone('baixo')}</button>
          <div class="painel" id="painel-colabs">${COLABS_MENU.map((m) => `
            <div><a href="#/colecao/${slug(m.nome)}"><strong>${m.nome}</strong></a>${m.itens.map((x) => `<a href="#/colecao/${slug(x)}">${x}</a>`).join('')}</div>`).join('')}<a class="painel-fim" href="#/colecao/do-34-ao-37"><strong>Tamanhos do 34 ao 37</strong></a></div></div>
        <a href="#/pagina/sobre">Sobre a ${escapar(CONFIG.marca)}</a>
        <div class="com-painel pequeno"><a href="#/colecao/acessorios">${escapar(CONFIG.marca)}</a><button aria-expanded="false" aria-controls="painel-marca" aria-label="Abrir o menu ${escapar(CONFIG.marca)}">${icone('baixo')}</button>
          <div class="painel" id="painel-marca">${ACESSORIOS_MENU.map((a) => `<a href="#/colecao/${slug(a)}">${a}</a>`).join('')}</div></div>
      </nav>
      <form class="busca so-computador" role="search"><input type="search" name="termo" aria-label="Procurar produtos" placeholder="Procurar produtos"><button aria-label="Procurar">${icone('busca')}</button></form>
      <div class="acoes">
        <button class="so-celular" data-abrir="busca" aria-label="Procurar">${icone('busca')}</button>
        <a class="so-computador" href="#/pagina/conta" aria-label="Minha conta">${icone('conta')}</a>
        <a class="so-computador" href="#/favoritos" aria-label="Lista de desejos">${icone('coracao')}</a>
        <button data-abrir="carrinho" aria-label="Abrir carrinho">${icone('carrinho')}<span class="contador"></span></button>
      </div>
    </div>`;
  el('barra').innerHTML = `
    <a href="#/" aria-label="Início">${icone('casa')}</a>
    <a href="#/colecao/todos" aria-label="Todas as colabs">${icone('grade')}</a>
    <button data-abrir="carrinho" aria-label="Abrir carrinho">${icone('carrinho')}<span class="contador"></span></button>
    <button data-abrir="busca" aria-label="Procurar">${icone('busca')}</button>`;
  const c = CONFIG.contato;
  const coluna = (titulo, links) => `<div><h2>${titulo}</h2>${links.map(([t, h]) => `<a href="#/${h}">${t}</a>`).join('')}</div>`;
  el('rodape').innerHTML = `
    <span class="logo">${escapar(CONFIG.marca)}</span>
    <div class="colunas">
      <div><h2>Formas de pagamento</h2><p>Escolha na hora de finalizar a compra.</p><p class="meios">${['Pix', 'Visa', 'Mastercard', 'Elo', 'Amex'].map((m) => `<span>${m}</span>`).join('')}</p></div>
      ${coluna(escapar(CONFIG.marca), [[`Sobre a ${escapar(CONFIG.marca)}`, 'pagina/sobre'], ['Fale conosco', 'pagina/contato'], ['Meus pedidos', 'pagina/rastreio'], ['Minha conta', 'pagina/conta'], ['Todas as colabs', 'colecao/todos']])}
      ${coluna('Políticas', [['Aviso legal', 'pagina/aviso-legal'], ['Privacidade', 'pagina/privacidade'], ['Termos de serviço', 'pagina/termos'], ['Envio', 'pagina/envio'], ['Trocas e devoluções', 'pagina/trocas'], ['Créditos das fotos', 'pagina/creditos']])}
      ${coluna('Colabs', COLABS_VITRINE.map((m) => [m, `colecao/${slug(m)}`]))}
      <div><h2>Fale conosco</h2><p><strong>Horários:</strong> ${emBranco(c.horario)}</p><p><strong>WhatsApp:</strong> ${emBranco(c.whatsapp)}<br><strong>E-mail:</strong> ${emBranco(c.email)}</p><p>CNPJ: ${emBranco(c.cnpj)}<br>${emBranco(c.endereco)}</p>${linkRede()}</div>
    </div>
    <div class="pedido"><h2>Onde está o seu pedido?</h2><a class="botao contorno claro" href="#/pagina/rastreio">Acompanhar pedido</a></div>
    <p class="aviso">Loja independente de revenda. Não é afiliada, patrocinada ou autorizada pelas marcas citadas. Os nomes das marcas pertencem aos seus donos e servem só para identificar os produtos.</p>`;
}

function atualizarContador() {
  document.querySelectorAll('.contador').forEach((c) => { c.textContent = carrinho.length || ''; });
}

// Gavetas: menu, busca, carrinho e filtros ---------------------------------

const GAVETAS = {
  menu: () => ({
    titulo: 'Menu', lado: 'esquerda', html: `
      <nav class="lista-menu">
        <a href="#/colecao/novidades">Novidades</a>
        <details><summary>Colabs</summary><a href="#/colecao/todos">Ver todas</a><a href="#/colecao/do-34-ao-37">Tamanhos do 34 ao 37</a>${COLABS_MENU.map((m) => `
          <details><summary>${m.nome}</summary><a href="#/colecao/${slug(m.nome)}">Ver tudo</a>${m.itens.map((x) => `<a href="#/colecao/${slug(x)}">${x}</a>`).join('')}</details>`).join('')}</details>
        <a href="#/pagina/sobre">Sobre a ${escapar(CONFIG.marca)}</a>
        <details><summary>${escapar(CONFIG.marca)}</summary>${ACESSORIOS_MENU.map((a) => `<a href="#/colecao/${slug(a)}">${a}</a>`).join('')}</details>
        <a href="#/favoritos">Lista de desejos</a><a href="#/pagina/conta">Minha conta</a><a href="#/pagina/rastreio">Acompanhe seu pedido</a><a href="#/pagina/ajuda">Ajuda</a>
      </nav>` }),
  busca: () => ({ titulo: 'Procurar', lado: 'direita', html: `<form class="busca" role="search"><input type="search" name="termo" aria-label="Procurar produtos" placeholder="Procurar produtos"><button aria-label="Procurar">${icone('busca')}</button></form>` }),
  carrinho: () => ({
    titulo: `Carrinho (${carrinho.length})`, lado: 'direita', html: carrinho.length ? `
      <div class="itens">${carrinho.map((i, n) => { const p = porId(i.id); return `
        <div class="item"><a class="quadro" href="#/tenis/${escapar(p.id)}">${imagem(p)}</a>
          <div><strong>${escapar(nomeCompleto(p))}</strong><span>Tamanho ${escapar(i.tamanho)}</span>${CONFIG.mostrarPrecos ? `<strong>${preco(p.preco)}</strong>` : ''}<button class="link" data-remover="${n}">Remover</button></div></div>`; }).join('')}</div>
      <div class="total">${CONFIG.mostrarPrecos ? `<p><span>Total</span><strong>${preco(somaCarrinho())}</strong></p><p class="pix">${preco(noPix(somaCarrinho()))} no Pix</p><p>Frete calculado no pagamento.</p>` : ''}
        <button class="botao" data-finalizar>Finalizar compra</button><p role="status"></p></div>`
      : '<p>Seu carrinho está vazio.</p><a class="botao" href="#/colecao/todos">Ver as colabs</a>' }),
  filtro: () => {
    const base = produtosDaRota();
    const opcoes = (campo, valores) => valores.map((v) => `<label><input type="checkbox" name="${campo}" value="${escapar(v)}"${filtros[campo]?.includes(v) ? ' checked' : ''}> ${escapar(v)}</label>`).join('');
    const marcas = [...new Set(base.map((p) => p.marca))].sort();
    const tamanhos = [...new Set(base.flatMap((p) => p.tamanhos))].sort((a, b) => a - b);
    return { titulo: 'Filtros', lado: 'esquerda', html: `
      <form id="form-filtro">
        <details open><summary>Disponibilidade</summary><label><input type="checkbox" name="estoque" value="sim"${filtros.estoque ? ' checked' : ''}> Em estoque</label></details>
        <details open><summary>Marca</summary>${opcoes('marca', marcas)}</details>
        <details open><summary>Tamanho</summary><div class="tres">${opcoes('tamanho', tamanhos)}</div></details>
        ${CONFIG.mostrarPrecos ? `<details open><summary>Preço</summary><div class="faixa-preco"><label>De <input type="number" name="min" min="0" inputmode="numeric" placeholder="0" value="${filtros.min ?? ''}"></label><label>Para <input type="number" name="max" min="0" inputmode="numeric" placeholder="${Math.max(0, ...base.map((p) => p.preco))}" value="${filtros.max ?? ''}"></label></div></details>` : ''}
        <button class="botao">Aplicar</button><button class="botao contorno" type="button" data-limpar>Limpar filtros</button>
      </form>` };
  }
};

const somaCarrinho = () => carrinho.reduce((soma, i) => soma + porId(i.id).preco, 0);

function abrirGaveta(nome) {
  if (gaveta.hidden) abriuGaveta = document.activeElement;
  const { titulo, lado, html } = GAVETAS[nome]();
  gaveta.className = lado;
  gaveta.setAttribute('aria-label', titulo);
  gaveta.innerHTML = `<div class="gaveta-topo"><h2>${titulo}</h2><button data-fechar aria-label="Fechar">${icone('fechar')}</button></div>${html}`;
  gaveta.hidden = el('fundo').hidden = false;
  document.body.classList.add('travado');
  (nome === 'busca' ? gaveta.querySelector('input') : gaveta).focus();
}

function fecharGaveta() {
  if (gaveta.hidden) return;
  gaveta.hidden = el('fundo').hidden = true;
  document.body.classList.remove('travado');
  if (abriuGaveta?.isConnected) abriuGaveta.focus();
}

// Telas --------------------------------------------------------------------

const cabecaSecao = (titulo, texto, link = '') => `<div class="cabeca"><div><h2>${titulo}</h2>${texto ? `<p>${texto}</p>` : ''}</div>${link ? `<a class="botao contorno" href="${link}">Ver mais</a>` : ''}</div>`;

// "fotoIlustrativa" marca a foto de um tênis parecido, para trocar antes de vender. Não aparece no site.
function slide(p) {
  const foto = p.fotoCapa || p.foto;
  return `<article class="slide" style="background-color:${escapar(p.fundo)}">
    <div class="slide-imagem${foto ? ' com-foto' : ''}">${imagem(p, foto)}</div>
    <div class="slide-texto"><h2>${escapar(p.colab || p.marca)}</h2><p>${escapar(p.nome)}</p><a class="botao" href="#/tenis/${escapar(p.id)}">Ver o par</a></div>
  </article>`;
}

// Passa os pares sozinho e espera quando a pessoa está com o mouse, o teclado ou um menu aberto.
function ligarSlides(capa) {
  const trilho = capa.querySelector('.slides');
  const pontos = [...capa.querySelectorAll('.ponto')];
  const botao = capa.querySelector('[data-tocar]');
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const comMouse = matchMedia('(hover: hover)').matches;
  let tocando = !semMovimento;
  let relogio;
  const atual = () => Math.round(trilho.scrollLeft / trilho.clientWidth);
  const ir = (n) => trilho.scrollTo({ left: ((n + pontos.length) % pontos.length) * trilho.clientWidth, behavior: semMovimento ? 'auto' : 'smooth' });
  const ocupado = () => document.hidden || !gaveta.hidden || (comMouse && capa.matches(':hover')) || capa.querySelector(':focus-visible');
  const armar = () => {
    clearTimeout(relogio);
    if (!tocando) return;
    relogio = setTimeout(() => {
      if (!capa.isConnected) return;
      if (!ocupado()) ir(atual() + 1);
      armar();
    }, SEGUNDOS_POR_PAR * 1000);
  };
  const marcar = () => {
    pontos.forEach((x, i) => x.setAttribute('aria-current', String(i === atual())));
    [...trilho.children].forEach((x, i) => { x.inert = i !== atual(); });
  };
  const mostrarBotao = () => {
    botao.innerHTML = icone(tocando ? 'pausar' : 'tocar');
    botao.setAttribute('aria-label', tocando ? 'Pausar o carrossel' : 'Passar os pares sozinho');
  };
  capa.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.passo) ir(atual() + Number(b.dataset.passo));
    else if (b.dataset.slide) ir(Number(b.dataset.slide));
    else { tocando = !tocando; mostrarBotao(); }
    armar();
  });
  trilho.addEventListener('scroll', () => { marcar(); armar(); }, { passive: true });
  marcar();
  mostrarBotao();
  armar();
}

function telaInicio() {
  const escolhidos = CAPA.map(porId).filter(Boolean);
  const capa = escolhidos.length ? escolhidos : PRODUTOS.slice(0, 3);
  const abas = [...new Set(PRODUTOS.map((p) => p.marca))];
  const parDa = (colab) => PRODUTOS.find(COLECOES[slug(colab)].filtro);
  const vitrines = COLABS_VITRINE.map((nome) => ({ nome, p: parDa(nome) })).filter((v) => v.p);
  const linhas = LINHAS_DESTAQUE.map((l) => ({ ...l, pares: l.pares.map(porId).filter(Boolean) })).filter((l) => l.pares.length);
  const estrela = parDa(COLAB_DESTAQUE.nome);
  tela.innerHTML = `
    <section class="capa" aria-roledescription="carrossel" aria-label="Pares em destaque">
      <h1 class="oculto">${escapar(CONFIG.marca)}: raridade em cada passo</h1>
      <div class="slides" tabindex="0">${capa.map(slide).join('')}</div>
      <div class="controles">
        <button data-passo="-1" aria-label="Par anterior">${icone('esquerda')}</button>
        ${capa.map((p, i) => `<button class="ponto" data-slide="${i}" aria-label="Mostrar ${escapar(nomeCompleto(p))}"></button>`).join('')}
        <button data-passo="1" aria-label="Próximo par">${icone('direita')}</button>
        <button data-tocar></button>
      </div>
    </section>
    <ul class="vantagens">
      <li>${icone('selo')}<div><strong>Todos os pares são novos</strong>Só colabs e edições limitadas</div></li>
      <li>${icone('caminhao')}<div><strong>Envio para todo o Brasil</strong>Com código de rastreio</div></li>
      <li>${icone('cartao')}<div><strong>Pix ou cartão</strong>${CONFIG.mostrarPrecos ? `Em até ${CONFIG.parcelas}x sem juros` : 'Escolha na hora da compra'}</div></li>
    </ul>
    ${linhas.map((l) => `<section class="secao">
      ${cabecaSecao(l.titulo, l.texto, `#/colecao/${slug(l.colecao)}`)}
      <div class="grade ${l.pares.length < 4 ? 'poucos' : 'quatro'}" style="--colunas:${l.pares.length}">${l.pares.map(cartao).join('')}</div>
    </section>`).join('')}
    <section class="secao">
      ${cabecaSecao('A seleção', 'Pares de colab que saíram em pouca quantidade, escolhidos um a um.', '#/colecao/todos')}
      <div class="abas" role="group" aria-label="Marcas">${['Todas', ...abas].map((a, i) => `<button data-aba="${escapar(a)}" aria-pressed="${i === 0}">${escapar(a)}</button>`).join('')}</div>
      <div class="grade quatro" id="mais-raros">${PRODUTOS.slice(0, 8).map(cartao).join('')}</div>
    </section>
    <section class="secao">
      ${cabecaSecao('As colabs que fizeram história')}
      ${carrossel('colabs', vitrines.map(({ nome, p }) => `
        <a class="vitrine" style="background-color:${escapar(p.fundo)}" href="#/colecao/${slug(nome)}">${imagem(p, p.fotoVitrine || p.foto)}<span><strong>${nome}</strong><small>Ver pares</small></span></a>`).join(''), 'vitrines')}
    </section>
    ${estrela ? `<section class="estrela">
      <div class="estrela-imagem">${imagem(estrela)}</div>
      <div><h2>${COLAB_DESTAQUE.titulo}</h2><p>${COLAB_DESTAQUE.texto}</p><a class="botao contorno claro" href="#/colecao/${slug(COLAB_DESTAQUE.nome)}">Ver a colab</a></div>
    </section>` : ''}
    <section class="secao">
      ${cabecaSecao('Novidades', 'Os últimos pares que entraram na seleção.', '#/colecao/novidades')}
      ${carrossel('lancamentos', [...PRODUTOS].reverse().slice(0, 8).map(cartao).join(''))}
    </section>
    <section class="secao encomenda"><h2>Procura um par específico?</h2><p>Diga o modelo, a colab e o seu tamanho.</p><a class="botao" href="#/pagina/contato">Fale com a gente</a></section>
    <section class="secao duas">
      <div><h2>Sobre nós</h2><div class="sobre-imagem">${imagem(capa[0])}</div><p>Uma seleção de colabs entre grifes, artistas e marcas de tênis.</p><a class="botao" href="#/pagina/sobre">Conheça a ${escapar(CONFIG.marca)}</a></div>
      <div><h2>Saiba antes</h2><p class="carta">${icone('carta')}<span>Aviso quando chega um par novo.<br>Poucos e-mails, só sobre colabs.</span></p>
        <form data-demonstracao><input type="email" required aria-label="Seu e-mail" placeholder="Seu e-mail"><button class="botao">Assinar</button><p role="status"></p></form></div>
    </section>
    <ul class="garantias">
      ${[['selo', 'Autenticidade', '[Como você verifica cada par]', 'sobre'], ['troca', 'Trocas e devoluções', 'Até 7 dias após a entrega.', 'trocas'], ['cadeado', 'Compra protegida', '[Seu meio de pagamento]', 'termos'], ['duvida', 'Perguntas frequentes', 'Respostas para as suas dúvidas.', 'ajuda'], ['conversa', 'Precisa de ajuda?', 'Fale com a nossa equipe.', 'contato']].map(([i, t, d, h]) => `<li><a href="#/pagina/${h}">${icone(i)}<span><strong>${t}</strong>${d}</span></a></li>`).join('')}
    </ul>`;
  ligarSlides(tela.querySelector('.capa'));
}

const rota = () => location.hash.replace(/^#\/?/, '').split('/').map((x) => { try { return decodeURIComponent(x); } catch { return x; } });

function produtosDaRota() {
  const [tipo, valor = ''] = rota();
  if (tipo === 'favoritos') return PRODUTOS.filter((p) => favoritos.includes(p.id));
  if (tipo === 'busca') {
    const termos = palavras(valor);
    return PRODUTOS.filter((p) => { const texto = [...palavrasDoTenis(p)].join(' '); return termos.every((t) => texto.includes(t)); });
  }
  const colecao = COLECOES[valor] || COLECOES.todos;
  const lista = PRODUTOS.filter(colecao.filtro);
  return colecao.inverter ? lista.reverse() : lista;
}

function telaLista(titulo, visiveis = POR_PAGINA) {
  const lista = produtosDaRota().filter((p) => (!filtros.estoque || p.tamanhos.length)
    && (!filtros.marca || filtros.marca.includes(p.marca))
    && (!filtros.tamanho || p.tamanhos.some((t) => filtros.tamanho.includes(t)))
    && (filtros.min === undefined || p.preco >= filtros.min)
    && (filtros.max === undefined || p.preco <= filtros.max));
  if (ORDENS[ordem][1]) lista.sort(ORDENS[ordem][1]);
  const ativos = Object.keys(filtros).length;
  tela.innerHTML = `
    <h1 class="titulo">${escapar(titulo)}</h1>
    <section class="secao lista">
      <div class="ferramentas"><button data-abrir="filtro">Filtro${ativos ? ` (${ativos})` : ''} ${icone('baixo')}</button>
        <label class="ordenar"><span class="oculto">Ordenar</span><select id="ordem">${Object.entries(ORDENS).map(([v, [t]]) => `<option value="${v}"${v === ordem ? ' selected' : ''}>${t}</option>`).join('')}</select>${icone('baixo')}</label>
        <span class="quantos" role="status">${lista.length} ${lista.length === 1 ? 'produto' : 'produtos'}</span></div>
      ${lista.length ? `<div class="grade">${lista.slice(0, visiveis).map(cartao).join('')}</div>` : `<div class="vazio"><p>${ativos ? 'Nenhum par com esses filtros.' : 'Nenhum par aqui por enquanto.'}</p>${ativos ? '<button class="botao" data-limpar>Limpar filtros</button>' : '<a class="botao" href="#/colecao/todos">Ver todas as colabs</a>'}</div>`}
      ${lista.length > visiveis ? '<button class="botao contorno mais" id="mais">Carregue mais</button>' : ''}
    </section>`;
  el('ordem').addEventListener('change', (e) => { ordem = e.target.value; telaLista(titulo); el('ordem').focus(); });
  el('mais')?.addEventListener('click', () => telaLista(titulo, visiveis + POR_PAGINA));
}

function telaProduto(p) {
  let tamanho = '';
  const fotos = p.fotos?.length ? p.fotos : [p.foto];
  const tamanhos = ACESSORIOS_MENU.includes(p.marca) ? ['Único'] : /infantil/i.test(p.nome) ? TAMANHOS_INFANTIL : TAMANHOS;
  const outros = PRODUTOS.filter((x) => x.id !== p.id).sort((a, b) => (b.marca === p.marca) - (a.marca === p.marca)).slice(0, 8);
  // Todo modelo tem quatro quadros. Quando faltam fotos, os outros são detalhes da primeira.
  const detalhes = fotos[0] ? ['bico', 'calcanhar', 'meio'] : ['espelho', 'bico', 'calcanhar'];
  const vistas = [
    ...fotos.map((f) => ({ f, classe: '' })),
    ...detalhes.map((classe) => ({ f: fotos[0], classe })).slice(0, Math.max(0, 4 - fotos.length))
  ].map(({ f, classe }) => `<div class="quadro ${classe}">${imagem(p, f)}</div>`);
  tela.innerHTML = `
    <div class="produto">
      <div class="galeria">${vistas.join('')}</div>
      <div class="ficha">
        <h1><strong>${escapar(p.colab || p.marca)}</strong> ${escapar(p.nome)}</h1>
        ${precos(p, 'grande')}
        ${CONFIG.mostrarPrecos ? `<dl><div><dt>No Pix</dt><dd><strong>${preco(noPix(p.preco))}</strong> ${CONFIG.descontoPix}% de desconto</dd></div><div><dt>No cartão</dt><dd><strong>até ${CONFIG.parcelas}x de ${preco(p.preco / CONFIG.parcelas)}</strong> sem juros</dd></div></dl>` : ''}
        <div class="linha-tamanho"><span id="rotulo-tamanho">Tamanho</span><a href="#/pagina/ajuda">Guia de tamanhos</a></div>
        <div class="tamanhos" role="group" aria-labelledby="rotulo-tamanho">${tamanhos.map((t) => `<button data-t="${t}" aria-pressed="false"${p.tamanhos.includes(t) ? '' : ' disabled'}>${t}</button>`).join('')}</div>
        <p role="status" class="erro" id="aviso"></p>
        <div class="comprar"><button class="botao" id="adicionar"${p.tamanhos.length ? '' : ' disabled'}>${p.tamanhos.length ? 'Adicionar ao carrinho' : 'Esgotado'}</button>${coracao(p)}</div>
        <ul class="resumo"><li>Par novo, nunca usado</li><li>Troca em até 7 dias</li><li>Envio com rastreio</li><li>Pix e cartão</li></ul>
        <details><summary>Descrição</summary><p>${p.descricao ? escapar(p.descricao) : '[Conte a história do par, os materiais, o estado e o que vem na caixa.]'}</p></details>
        <details><summary>Autenticidade</summary><p>[Explique como você verifica cada par.]</p></details>
        <details><summary>Trocas e devoluções</summary><p>Você pode desistir em até 7 dias depois de receber o produto. <a href="#/pagina/trocas">Ver a política completa</a></p></details>
      </div>
    </div>
    ${outros.length ? `<section class="secao">${cabecaSecao('Leve o próximo par')}${carrossel('proximos', outros.map(cartao).join(''))}</section>` : ''}`;
  const botoes = tela.querySelectorAll('.tamanhos button');
  botoes.forEach((b) => b.addEventListener('click', () => {
    tamanho = b.dataset.t;
    el('aviso').textContent = '';
    botoes.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
  el('adicionar').addEventListener('click', () => {
    if (!tamanho) { el('aviso').textContent = 'Escolha um tamanho antes de adicionar.'; return; }
    carrinho.push({ id: p.id, tamanho });
    guardar(CHAVES.carrinho, carrinho);
    atualizarContador();
    abrirGaveta('carrinho');
  });
}

function telaPagina(pagina) {
  const c = CONFIG.contato;
  if (pagina.historia) {
    tela.innerHTML = `<div class="sobre"><div class="sobre-fotos">
        <img src="img/sobre-tenis.jpg" width="1200" height="900" alt="Prateleira de vidro iluminada com tênis de colaborações, com um Air Jordan 1 Low na frente">
        <img src="img/sobre-sao-paulo.jpg" width="1200" height="900" alt="Centro de São Paulo no fim da tarde, com a torre do Banespão"></div>
      <article class="historia"><h1>${escapar(pagina.titulo)}</h1>
        ${pagina.historia.map((t) => (t.startsWith('!') ? `<p class="frase">${escapar(t.slice(1))}</p>` : `<p>${escapar(t)}</p>`)).join('')}
        <a class="botao" href="#/colecao/todos">Ver as colabs</a></article></div>`;
    return;
  }
  tela.innerHTML = `<h1 class="titulo">${escapar(pagina.titulo)}</h1><section class="texto">
    ${(pagina.texto || []).map((t) => `<p>${escapar(t)}</p>`).join('')}
    ${(pagina.perguntas || []).map(([q, r]) => `<details><summary>${escapar(q)}</summary><p>${escapar(r)}</p></details>`).join('')}
    ${pagina.creditos ? `<ul class="creditos">${CREDITOS.map(([arquivo, nome, autor, origem, licenca, link]) => `<li><img src="fotos/${arquivo}.jpg" alt="" loading="lazy"><span><a href="${escapar(origem)}" target="_blank" rel="noopener">${escapar(nome)}</a><br>Autor: ${escapar(autor)}${licenca ? `<br>Licença: <a href="${link}" target="_blank" rel="noopener">${licenca}</a>` : ''}</span></li>`).join('')}</ul>` : ''}
    ${pagina.contato ? `<p><strong>Horários:</strong> ${emBranco(c.horario)}</p><p><strong>WhatsApp:</strong> ${emBranco(c.whatsapp)}</p><p><strong>E-mail:</strong> ${emBranco(c.email)}</p><p><strong>Empresa:</strong> ${emBranco(c.empresa)}</p>` : ''}
    ${pagina.formulario ? `<form data-demonstracao>${pagina.formulario.slice(0, -1).map((r, i) => `<label for="campo-${i}">${r}</label><input id="campo-${i}" autocomplete="off" required>`).join('')}<button class="botao">${pagina.formulario.at(-1)}</button><p role="status"></p></form>` : ''}
  </section>`;
}

function telaAviso(titulo, texto) {
  tela.innerHTML = `<h1 class="titulo">${titulo}</h1><section class="texto"><p>${texto}</p></section>`;
}

function desenhar() {
  const [tipo, valor = ''] = rota();
  document.body.classList.toggle('na-capa', !tipo && PRODUTOS.length > 0);
  if (tipo === 'colecao') telaLista((COLECOES[valor] || COLECOES.todos).titulo);
  else if (tipo === 'busca') telaLista(`Busca: ${valor}`);
  else if (tipo === 'favoritos') telaLista('Lista de desejos');
  else if (tipo === 'tenis' && porId(valor)) telaProduto(porId(valor));
  else if (tipo === 'pagina' && PAGINAS[valor]) telaPagina(PAGINAS[valor]);
  else if (tipo) telaAviso('Página não encontrada', '<a href="#/">Voltar para o início</a>');
  else if (PRODUTOS.length) telaInicio();
  else telaAviso('Nenhum par à venda agora', 'Volte em breve para ver as novidades.');
}

function abrirRota() {
  filtros = {};
  ordem = 'selecao';
  fecharGaveta();
  fecharPaineis();
  desenhar();
  window.scrollTo(0, 0);
}

function fecharPaineis() {
  document.querySelectorAll('.com-painel').forEach((x) => { x.classList.remove('aberto'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
  if (document.activeElement?.closest?.('.com-painel')) document.activeElement.blur();
}

// Depois de escolher um link, o painel só volta a abrir quando o mouse sai do menu e entra de novo.
function recolherPainel(link) {
  const caixa = link.closest('.com-painel');
  if (!caixa) return;
  caixa.classList.add('recolhido');
  caixa.addEventListener('mouseleave', () => caixa.classList.remove('recolhido'), { once: true });
}

// Cliques e formulários ------------------------------------------------------

document.addEventListener('click', (e) => {
  const alvo = e.target.closest('button, a, #fundo');
  if (!alvo) { if (!e.target.closest('.painel')) fecharPaineis(); return; }
  const d = alvo.dataset;
  if (alvo.matches('a')) recolherPainel(alvo);
  if (alvo.id === 'fundo' || 'fechar' in d) fecharGaveta();
  else if (d.abrir) abrirGaveta(d.abrir);
  else if (alvo.matches('a') && alvo.hash === location.hash && alvo.hash) { fecharGaveta(); fecharPaineis(); }
  else if (alvo.parentElement.matches('.com-painel')) {
    const caixa = alvo.parentElement;
    const abrir = alvo.matches('button') && !caixa.classList.contains('aberto');
    fecharPaineis();
    if (abrir) { caixa.classList.add('aberto'); alvo.setAttribute('aria-expanded', 'true'); }
  } else if (d.favorito) {
    const id = d.favorito;
    favoritos = favoritos.includes(id) ? favoritos.filter((x) => x !== id) : [...favoritos, id];
    guardar(CHAVES.favoritos, favoritos);
    if (rota()[0] === 'favoritos') desenhar();
    else document.querySelectorAll('[data-favorito]').forEach((b) => b.setAttribute('aria-pressed', String(favoritos.includes(b.dataset.favorito))));
  } else if (d.remover) {
    carrinho.splice(Number(d.remover), 1);
    guardar(CHAVES.carrinho, carrinho);
    atualizarContador();
    abrirGaveta('carrinho');
  } else if ('finalizar' in d) alvo.nextElementSibling.textContent = 'O pagamento ainda não está ligado nesta prévia.';
  else if ('limpar' in d) { filtros = {}; fecharGaveta(); desenhar(); }
  else if (d.rolar) {
    const trilho = el(d.rolar);
    trilho.scrollBy({ left: Number(d.lado) * trilho.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  } else if (d.aba) {
    tela.querySelectorAll('[data-aba]').forEach((b) => b.setAttribute('aria-pressed', String(b === alvo)));
    el('mais-raros').innerHTML = PRODUTOS.filter((p) => d.aba === 'Todas' || p.marca === d.aba).slice(0, 8).map(cartao).join('');
  }
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.matches('.busca')) {
    const termo = form.elements.termo.value.trim();
    if (!termo) return;
    const destino = `#/busca/${encodeURIComponent(termo)}`;
    if (location.hash === destino) fecharGaveta(); else location.hash = destino;
  } else if (form.id === 'form-filtro') {
    const dados = new FormData(form);
    const numero = (campo) => (dados.get(campo) ? Number(dados.get(campo)) : undefined);
    const lista = (campo) => (dados.getAll(campo).length ? dados.getAll(campo) : undefined);
    filtros = Object.fromEntries(Object.entries({ estoque: dados.get('estoque') || undefined, marca: lista('marca'), tamanho: lista('tamanho'), min: numero('min'), max: numero('max') }).filter(([, v]) => v !== undefined));
    fecharGaveta();
    desenhar();
  } else if ('demonstracao' in form.dataset) {
    form.querySelector('[role=status]').textContent = 'Nesta prévia, nada é enviado.';
    form.reset();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { fecharGaveta(); fecharPaineis(); }
  if (e.key !== 'Tab' || gaveta.hidden) return;
  const focaveis = [...gaveta.querySelectorAll('a, button, input, summary')].filter((x) => x.offsetParent);
  const [primeiro, ultimo] = [focaveis[0], focaveis.at(-1)];
  if (e.shiftKey && (document.activeElement === primeiro || document.activeElement === gaveta)) { e.preventDefault(); ultimo.focus(); }
  else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
});

window.addEventListener('scroll', () => document.body.classList.toggle('rolou', window.scrollY > 60), { passive: true });

async function iniciar() {
  montarMoldura();
  telaAviso('Carregando', 'Buscando os pares disponíveis.');
  try {
    PRODUTOS = await carregarProdutos();
  } catch (erro) {
    console.error(erro);
    telaAviso('Não foi possível carregar a loja', 'Verifique sua internet e atualize a página.');
    return;
  }
  carrinho = ler(CHAVES.carrinho).filter((i) => porId(i?.id)?.tamanhos.includes(i.tamanho));
  favoritos = ler(CHAVES.favoritos).filter(porId);
  guardar(CHAVES.carrinho, carrinho);
  atualizarContador();
  window.addEventListener('hashchange', abrirRota);
  abrirRota();
}

iniciar();
