// Busca os produtos no Supabase. Sem banco configurado em js/config.js, usa os de exemplo.
async function carregarProdutos() {
  const { url, chave } = CONFIG.banco;
  if (!url || !chave) return comFotos(PRODUTOS_EXEMPLO);

  const consulta = new URLSearchParams({
    select: [
      'id,nome,colab,marca,cano,preco,precoAntigo:preco_antigo,descricao,fundo,cores',
      'foto,fotos,fotoCapa:foto_capa,fotoVitrine:foto_vitrine',
      'estoque(tamanho)'
    ].join(),
    'estoque.quantidade': 'gt.0',
    order: 'ordem,criado_em'
  });
  const resposta = await fetch(`${url.replace(/\/+$/, '')}/rest/v1/produtos?${consulta}`, {
    headers: { apikey: chave }
  });
  if (!resposta.ok) throw new Error(`O banco respondeu ${resposta.status}: ${await resposta.text()}`);

  const produtos = await resposta.json();
  return comFotos(produtos.map(({ estoque, ...p }) => ({ ...p, foto: p.foto || p.fotos?.[0], tamanhos: estoque.map((e) => e.tamanho) })));
}
