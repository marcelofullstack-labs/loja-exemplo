// Carrinho da loja de exemplo (fictício)
export function total(itens) {
  let soma = 0;
  for (const item of itens) {
    soma = soma + item.preco * item.quantidade;
  }
  return soma;
}

export function adicionar(itens, produto) {
  itens.push({ ...produto, quantidade: 1 });
  return itens;
}
