// Textos das páginas de ajuda. Complete tudo o que está entre colchetes antes de abrir a loja.
const PAGINAS = {
  sobre: {
    titulo: `Sobre a ${CONFIG.marca}`,
    texto: [`A ${CONFIG.marca} reúne colabs e edições limitadas para o mercado de luxo brasileiro: pares criados por grifes, artistas e marcas de tênis, que saíram em pouca quantidade.`, 'Modelos comuns, que estão em qualquer loja, não entram na seleção.', '[Conte aqui a história da loja: quem é você, como começou e como encontra os pares.]']
  },
  ajuda: {
    titulo: 'Perguntas frequentes',
    perguntas: [
      ['Os tênis são originais?', '[Explique como você verifica cada par e que prova o cliente recebe.]'],
      ['Como escolho o tamanho?', 'Os tamanhos da loja seguem a numeração brasileira. [Acrescente uma tabela com a medida em centímetros.]'],
      ['Quais são as formas de pagamento?', '[Liste os meios de pagamento que você vai aceitar.]'],
      ['Quanto tempo demora a entrega?', '[Informe o prazo para postar e o prazo por região.]'],
      ['Posso trocar ou devolver?', 'Em compras pela internet, você pode desistir em até 7 dias depois de receber o produto. [Explique como pedir e quem paga o frete da troca de tamanho.]']
    ]
  },
  rastreio: { titulo: 'Acompanhe seu pedido', formulario: ['Número do pedido', 'E-mail da compra', 'Acompanhar'] },
  conta: { titulo: 'Minha conta', formulario: ['E-mail', 'Senha', 'Entrar'] },
  contato: { titulo: 'Fale conosco', contato: true },
  'aviso-legal': { titulo: 'Aviso legal', texto: [`A ${CONFIG.marca} é uma loja independente de revenda. Não é afiliada, patrocinada ou autorizada pelas marcas citadas. Os nomes das marcas pertencem aos seus donos e servem só para identificar os produtos.`, '[Razão social, CNPJ e endereço da empresa.]'] },
  privacidade: { titulo: 'Política de privacidade', texto: ['[Explique quais dados a loja guarda, para que usa e como o cliente pede para apagar. Peça ajuda a um advogado para seguir a LGPD.]'] },
  termos: { titulo: 'Termos de serviço', texto: ['[Regras de uso da loja e condições de compra.]'] },
  envio: { titulo: 'Envio', texto: ['[Transportadoras, prazos, regiões atendidas e valor do frete.]'] },
  trocas: { titulo: 'Trocas e devoluções', texto: ['Em compras pela internet, você pode desistir em até 7 dias depois de receber o produto.', '[Explique como pedir, como embalar o par e em quanto tempo o dinheiro volta.]'] }
};
