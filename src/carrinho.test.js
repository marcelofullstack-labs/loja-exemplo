import test from "node:test";
import assert from "node:assert/strict";
import { adicionar, total } from "./carrinho.js";

test("soma total dos itens do carrinho", () => {
  const itens = [
    { id: 1, preco: 25, quantidade: 2 },
    { id: 2, preco: 10, quantidade: 1 },
  ];
  assert.equal(total(itens), 60);
});

test("adiciona item com quantidade inicial 1", () => {
  const itens = adicionar([], { id: 1, preco: 15 });
  assert.equal(itens.length, 1);
  assert.equal(itens[0].quantidade, 1);
});
