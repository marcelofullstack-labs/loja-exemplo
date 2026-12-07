// Carrinho da loja de exemplo (fictício)
const CUPONS = { BEMVINDO10: 0.1, FRETE5: 0.05 };

export function total(itens, cupom) {
  const bruto = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  const desconto = CUPONS[cupom?.toUpperCase()] ?? 0;
  return Math.round(bruto * (1 - desconto) * 100) / 100;
}

export function adicionar(itens, produto) {
  const existente = itens.find((i) => i.id === produto.id);
  if (existente) {
    existente.quantidade += 1;
    return itens;
  }
  itens.push({ ...produto, quantidade: 1 });
  return itens;
}
