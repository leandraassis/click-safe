import { larguraDaJanela } from "./Janela.js";

const DURACAO_ENVIO = 250;
const ESCALA_FINAL_ENVIO = 0.05;
const ALFA_FINAL_ENVIO = 0.2;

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
