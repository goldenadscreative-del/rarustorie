// Nome que aparece no logo e na loja, e moeda. O projeto se chama Rarus Storie.
const CONFIG = {
  marca: 'Rarus',
  idioma: 'pt-BR',
  moeda: 'BRL',

  // Mostra o aviso "Site em construção" no topo. Mude para false quando os produtos forem reais.
  previa: true,

  // Condições de EXEMPLO. Confirme com o seu meio de pagamento antes de vender.
  descontoPix: 5,
  parcelas: 10,

  // Enquanto estiver vazio, a loja mostra "[a preencher]".
  contato: {
    horario: '',
    whatsapp: '',
    email: '',
    empresa: '',
    cnpj: '',
    endereco: '',
    instagram: ''
  },

  // Banco de dados (Supabase). Com os dois campos vazios, a loja mostra os produtos de exemplo.
  // Use SOMENTE a chave pública, que começa com "sb_publishable_".
  // A chave secreta ("sb_secret_") nunca pode entrar aqui, porque este arquivo é público.
  banco: {
    url: '',
    chave: ''
  }
};
