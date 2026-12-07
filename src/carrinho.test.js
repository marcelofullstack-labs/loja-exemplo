import { total, adicionar } from "./carrinho.js";

const itens = adicionar(adicionar([], { id: 1, preco: 50 }), { id: 1, preco: 50 });
console.assert(itens.length === 1 && itens[0].quantidade === 2, "agrupa item repetido");
console.assert(total(itens, "bemvindo10") === 90, "aplica 10% de desconto");
console.assert(total(itens) === 100, "sem cupom");
