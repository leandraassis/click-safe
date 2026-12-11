import { COR, criarTexto } from "../config/tema.js";
import { larguraDaJanela } from "./Janela.js";
import { formatarValor } from "./formatarValor.js";

const DURACAO_ENVIO = 250;
const ESCALA_FINAL_ENVIO = 0.05;
const ALFA_FINAL_ENVIO = 0.2;

const DURACAO_POP = 150;
const ESCALA_INICIAL_POP = 0.85;

const DURACAO_FADE = 250;
const PROFUNDIDADE_FADE = 100;
const LARGURA_TELA = 640;
const ALTURA_TELA = 360;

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

export function abrirComPop(scene, janela) {
  janela.getData("pop")?.complete();
  const moldura = janela.getByName("moldura");
  let base = null;
  let pop = null;

  const posicionar = (escala) => {
    base ??= { x: janela.x, y: janela.y };
    janela.setScale(escala).setPosition(
      base.x + Math.round((moldura.width * (1 - escala)) / 2),
      base.y + Math.round((moldura.height * (1 - escala)) / 2)
    );
  };

  janela.setAlpha(0);
  scene.events.once("update", () => {
    if (!janela.scene) return;
    janela.setAlpha(1);
    posicionar(ESCALA_INICIAL_POP);
    pop = scene.tweens.addCounter({
      from: ESCALA_INICIAL_POP,
      to: 1,
      duration: DURACAO_POP,
      ease: "Back.easeOut",
      onUpdate: (tween) => posicionar(tween.getValue()),
      onComplete: () => {
        janela.setData("pop", null);
        posicionar(1);
      },
    });
    janela.setData("pop", pop);
  });
  janela.once("destroy", () => pop?.remove());
}

function criarVeu(scene, alfa) {
  return scene.add.rectangle(0, 0, LARGURA_TELA, ALTURA_TELA, COR.fundoNoite)
    .setOrigin(0)
    .setDepth(PROFUNDIDADE_FADE)
    .setAlpha(alfa);
}

export function sairComFade(scene, aoTerminar) {
  const veu = criarVeu(scene, 0).setInteractive();
  scene.tweens.add({
    targets: veu,
    alpha: 1,
    duration: DURACAO_FADE,
    onComplete: aoTerminar,
  });
}

export function entrarComFade(scene) {
  const veu = criarVeu(scene, 1);
  scene.tweens.add({
    targets: veu,
    alpha: 0,
    duration: DURACAO_FADE,
    onComplete: () => veu.destroy(),
  });
}
