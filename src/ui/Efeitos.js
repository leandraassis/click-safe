import { COR, criarTexto } from "../config/tema.js";
import { larguraDaJanela } from "./Janela.js";
import { formatarValor } from "./formatarValor.js";

const DURACAO_ENVIO = 250;
const ESCALA_FINAL_ENVIO = 0.05;
const ALFA_FINAL_ENVIO = 0.2;

const DURACAO_GANHO = 1000;
const SUBIDA_GANHO = 20;
const PROFUNDIDADE_GANHO = 10;

export function animarEnvio(scene, janela, xAlvo, yAlvo, aoTerminar) {
  const largura = larguraDaJanela(janela) * ESCALA_FINAL_ENVIO;
  const altura = janela.getByName("moldura").height * ESCALA_FINAL_ENVIO;

  janela.setData("enviando", true);
  janela.list.forEach((objeto) => objeto.disableInteractive?.());

  scene.tweens.add({
    targets: janela,
    x: xAlvo - largura / 2,
    y: yAlvo - altura / 2,
    scale: ESCALA_FINAL_ENVIO,
    alpha: ALFA_FINAL_ENVIO,
    duration: DURACAO_ENVIO,
    ease: "Quad.easeIn",
    onComplete: () => {
      janela.destroy();
      aoTerminar();
    },
  });
}

export function mostrarGanho(scene, xCentro, y, valor) {
  const texto = valor > 0 ? `+${formatarValor(valor)}` : formatarValor(valor);
  const cor = valor > 0 ? COR.destaque : valor < 0 ? COR.perigo : COR.textoSuave;
  const rotulo = criarTexto(scene, 0, y, texto, cor).setDepth(PROFUNDIDADE_GANHO);
  rotulo.setX(Math.floor(xCentro - rotulo.width / 2));
  rotulo.setData("ganho", valor);

  scene.tweens.add({
    targets: rotulo,
    props: {
      y: { value: y - SUBIDA_GANHO, ease: "Quad.easeOut" },
      alpha: { value: 0, ease: "Quad.easeIn" },
    },
    duration: DURACAO_GANHO,
    onComplete: () => rotulo.destroy(),
  });
}
