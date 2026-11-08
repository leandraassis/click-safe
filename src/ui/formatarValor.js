export function formatarValor(valor) {
  return valor < 0 ? `-R$ ${-valor}` : `R$ ${valor}`;
}
