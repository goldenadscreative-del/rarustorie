// Ícones desenhados para a loja, em traço simples.
const TRACOS = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  fechar: '<path d="M5 5l14 14M19 5L5 19"/>',
  busca: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  conta: '<circle cx="12" cy="8" r="4.2"/><path d="M4 21c.6-4.4 3.8-6.6 8-6.6s7.400 2.200 8 6.600z"/>',
  coracao: '<path d="M12 20.500C5 15.700 2.800 12.300 2.800 8.900 2.800 6 5 4 7.500 4c1.900 0 3.500 1 4.500 2.700C13 5 14.600 4 16.500 4 19 4 21.200 6 21.200 8.900c0 3.400-2.200 6.800-9.200 11.600z"/>',
  carrinho: '<path d="M2 4h3l2.600 11.500h10.800L21 7.500H6"/><circle cx="9" cy="19.500" r="1.500"/><circle cx="17" cy="19.500" r="1.500"/>',
  casa: '<path d="M3 11.500L12 4l9 7.500M5.500 9.500V20h13V9.500M10 20v-6h4v6"/>',
  grade: '<path d="M4 4h16v16H4zM12 4v16M4 12h16"/>',
  baixo: '<path d="M6 9l6 6 6-6"/>',
  esquerda: '<path d="M21 12H3M9 6l-6 6 6 6"/>',
  direita: '<path d="M3 12h18M15 6l6 6-6 6"/>',
  pausar: '<path d="M8 5v14M16 5v14"/>',
  tocar: '<path d="M7 4.500l12 7.500-12 7.500z"/>',
  cartao: '<path d="M3 5.500h18v13H3zM3 10h18M6.500 15h4"/>',
  caminhao: '<path d="M2 6h12v11H2zM14 10h4.500L22 13.500V17h-8z"/><circle cx="6.500" cy="18" r="1.800"/><circle cx="17.500" cy="18" r="1.800"/>',
  troca: '<path d="M4 9h15M15 5l4 4-4 4M20 15H5M9 11l-4 4 4 4"/>',
  selo: '<circle cx="12" cy="12" r="9"/><path d="M8 12.300l2.800 2.800L16.200 9.500"/>',
  cadeado: '<path d="M5.500 10.500h13V20h-13zM8.500 10.500V7.500a3.500 3.500 0 017 0v3"/>',
  duvida: '<circle cx="12" cy="12" r="9"/><path d="M9.300 9.500c.2-1.600 1.300-2.500 2.800-2.500s2.700 1 2.700 2.400c0 1.900-2.700 2.100-2.700 4.100M12 16.500v.6"/>',
  conversa: '<path d="M3.500 5h17v11.500H11L6.500 20v-3.500h-3z"/>',
  carta: '<path d="M3 5.500h18v13H3zM3 6l9 7 9-7"/>',
  instagram: '<rect x="3.500" y="3.500" width="17" height="17" rx="4.500"/><circle cx="12" cy="12" r="4"/><path d="M16.800 7.100v.1"/>'
};
const icone = (nome) => `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true">${TRACOS[nome]}</svg>`;
