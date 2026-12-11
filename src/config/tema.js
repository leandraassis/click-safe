// As cores vêm da paleta Endesga 32 (lospec.com/palette-list/endesga-32).

export const COR = {
  // Área de trabalho (do mais escuro ao mais claro)
  fundoNoite: 0x181425,
  fundoEscuro: 0x262b44,
  fundoMedio: 0x3a4466,
  fundoAzul: 0x124e89,

  // Janelas
  borda: 0x181425,
  barraTitulo: 0x262b44,
  moldura: 0xc0cbdc,
  corpoJanela: 0xffffff,

  // Texto
  texto: 0x181425, // texto escuro, sobre o corpo branco das janelas
  textoClaro: 0xffffff, // texto sobre fundos escuros (barra de título, área de trabalho)
  textoFraco: 0x5a6988, // rótulos e informações secundárias
  textoSuave: 0xc0cbdc, // texto secundário sobre fundos escuros

  // Cores com significado
  link: 0x124e89,
  perigo: 0xe43b44, // golpe, erro, lixeira
  seguro: 0x3e8948, // legítimo, acerto, enviar
  destaque: 0xfeae34, // dinheiro do fundo e avisos importantes
  destaqueEscuro: 0xf77622,
  seguroClaro: 0x63c74d, // fundo do trecho provado (acerto), o seguro é escuro demais pra ler o texto por cima

  // A nota do morador, num "papel" creme separado do e-mail
  papelNota: 0xead4aa,
  bordaNota: 0xc28569,
};

// Converte uma cor do formato número (0x181425) para o formato texto ("#181425").
export function corTexto(cor) {
  return "#" + cor.toString(16).padStart(6, "0");
}

// A fonte m6x11plus, de Daniel Linssen (managore.itch.io/m6x11), uso livre com crédito.
export const FONTE = {
  chave: "m6x11plus",
  imagem: "assets/fonts/m6x11plus.png",
  dados: "assets/fonts/m6x11plus.xml",
  normal: 14,
  grande: 28,
};

export const CURSOR = {
  seta: "url(assets/cursores/seta.png) 0 0, default",
  mao: "url(assets/cursores/mao.png) 6 0, pointer",
};

export function criarTexto(scene, x, y, texto, cor = COR.texto, opcoes = {}) {
  const { larguraMaxima = 0, tamanho = FONTE.normal } = opcoes;
  return scene.add.bitmapText(x, y, FONTE.chave, texto, tamanho)
    .setTint(cor)
    .setMaxWidth(larguraMaxima);
}
