// Busca os produtos no Supabase. Sem banco configurado em js/config.js, usa os de exemplo.
async function carregarProdutos() {
  const { url, chave } = CONFIG.banco;
  if (!url || !chave) return PRODUTOS_EXEMPLO;

  const consulta = new URLSearchParams({
    select: 'id,nome,colab,marca,cano,preco,foto,fundo,cores,destaque,estoque(tamanho)',
    'estoque.quantidade': 'gt.0',
    order: 'ordem,nome'
  });
  const resposta = await fetch(`${url.replace(/\/+$/, '')}/rest/v1/produtos?${consulta}`, {
    headers: { apikey: chave }
  });
  if (!resposta.ok) throw new Error(`O banco respondeu ${resposta.status}: ${await resposta.text()}`);

  const produtos = await resposta.json();
  return produtos.map(({ estoque, ...p }) => ({ ...p, tamanhos: estoque.map((e) => e.tamanho) }));
}
