// Nome que aparece no logo e na loja, e moeda. O projeto se chama Rarus Storie.
const CONFIG = {
  marca: 'Rarus',
  idioma: 'pt-BR',
  moeda: 'BRL',

  // Banco de dados (Supabase). Com os dois campos vazios, a loja mostra os produtos de exemplo.
  // Use SOMENTE a chave pública, que começa com "sb_publishable_".
  // A chave secreta ("sb_secret_") nunca pode entrar aqui, porque este arquivo é público.
  banco: {
    url: '',
    chave: ''
  }
};
