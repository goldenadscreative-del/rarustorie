// Textos das páginas de ajuda. Complete tudo o que está entre colchetes antes de abrir a loja.
const PAGINAS = {
  // As frases que começam com "!" aparecem em destaque.
  sobre: {
    titulo: `Sobre a ${CONFIG.marca}`,
    historia: [
      '!Tudo começou com um par que esgotou.',
      'Era uma edição limitada, daquelas que a gente espera durante meses. Despertador ligado, página aberta, cartão na mão. Em poucos segundos, a tela mudou: esgotado.',
      'Quem ama tênis conhece essa sensação. Depois dela vem a busca: grupos de mensagem, lojas do outro lado do mundo, anúncios sem resposta, o tamanho que nunca é o seu. Cada par raro parecia estar em um lugar diferente, e chegar até ele dependia de sorte.',
      'Mas foi nessa procura que a paixão cresceu. Cada modelo tinha uma história: a colaboração que juntou dois mundos, a cor que saiu uma única vez, o par que lembrava uma época, uma música, uma pessoa. Quanto mais difícil era encontrar, mais valia a pena procurar.',
      'Um dia, a pergunta mudou. Em vez de “onde eu encontro esse tênis?”, ela virou:',
      '!E se todos eles estivessem em um só lugar?',
      'Assim nasceu a RARU.',
      'Reunimos aqui as edições limitadas, as colaborações e os modelos que somem das prateleiras antes que a maioria consiga ver. Escolhemos cada par com o mesmo olhar de quem já passou noites procurando por ele. E todos são novos: não vendemos nada usado.',
      'A RARU é para quem repara nos detalhes, para quem guarda a caixa e para quem sabe que um tênis pode contar uma história antes mesmo do primeiro passo.',
      'A sua busca termina aqui.',
      '!RARU. O raro encontra você.'
    ]
  },
  ajuda: {
    titulo: 'Perguntas frequentes',
    perguntas: [
      ['Os tênis são novos?', 'Sim. Todos os pares são novos. Não vendemos nada usado.'],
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
  trocas: { titulo: 'Trocas e devoluções', texto: ['Em compras pela internet, você pode desistir em até 7 dias depois de receber o produto.', '[Explique como pedir, como embalar o par e em quanto tempo o dinheiro volta.]'] },
  creditos: { titulo: 'Créditos das fotos', creditos: true, texto: ['Veja de onde vem cada foto da loja e a licença, quando ela é de uso livre. Nós reduzimos o tamanho e recortamos as imagens. As fotos com licença CC BY-SA, com essas mudanças, continuam sob a mesma licença. Os autores não têm ligação com a loja.', 'A imagem da página Sobre é uma cena em 3D criada para a loja, e não a foto de um lugar real. Ela usa, com cores alteradas, os modelos “Materials Variants Shoe” (© Shopify), “Glam Velvet Sofa” (© Wayfair, por Eric Chadwick) e “Diffuse Transmission Plant” (© Darmstadt Graphics Group, por Eric Chadwick, a partir de um modelo de Rico Cilliers), da coleção glTF Sample Assets, com licença CC BY 4.0 (creativecommons.org/licenses/by/4.0).'] }
};
