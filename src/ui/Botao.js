import { COR, CURSOR, criarTexto } from "../config/tema.js";

const CORTE = 3;
const PADDING_X = 8;
const ALTURA_PADRAO = 18;
const ALTURA_MAIUSCULAS = 11;

export function criarBotao(scene, x, y, texto, aoClicar, opcoes = {}) {
  const textoObj = criarTexto(scene, 0, 0, texto, COR.texto);
  const largura = opcoes.largura ?? textoObj.width + PADDING_X * 2;
  const altura = opcoes.altura ?? ALTURA_PADRAO;

  const fundo = scene.add.nineslice(x, y, "botao", undefined, largura, altura, CORTE, CORTE, CORTE, CORTE)
    .setOrigin(0)
    .setInteractive({ cursor: CURSOR.mao });

  let pressionado = false;

  const centralizar = () => {
    textoObj.setPosition(
      x + Math.floor((largura - textoObj.width) / 2),
      y + Math.ceil((altura - ALTURA_MAIUSCULAS) / 2) + (opcoes.ajusteTexto ?? 0) + (pressionado ? 1 : 0)
    );
  };

  const pressionar = (valor) => {
    pressionado = valor;
    fundo.setTexture(valor ? "botao-pressionado" : "botao");
    centralizar();
  };
  centralizar();

  scene.children.bringToTop(textoObj);

  fundo.on("pointerover", () => textoObj.setTint(COR.link));
  fundo.on("pointerout", () => {
    textoObj.setTint(COR.texto);
    if (pressionado) pressionar(false);
  });

  fundo.on("pointerdown", () => pressionar(true));
  fundo.on("pointerup", () => {
    if (!pressionado) return;
    pressionar(false);
    textoObj.setTint(COR.texto);
    aoClicar();
  });

  const trocarTexto = (novo) => {
    textoObj.setText(novo);
    centralizar();
  };

  return { fundo, texto: textoObj, trocarTexto };
}
