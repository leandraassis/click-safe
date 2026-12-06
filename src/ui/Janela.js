import { COR, criarTexto } from "../config/tema.js";

const ALTURA_BARRA = 18;
const LADO_BOTAO = 11;

const NINE_SLICE = { esquerda: 4, direita: 4, cima: 21, baixo: 4 };

export default function criarJanela(scene, x, y, largura, altura, titulo, fechavel = false) {
  const janela = scene.add.container(x, y);
  const moldura = scene.add.nineslice(
    0, 0, "janela", undefined, largura, altura,
    NINE_SLICE.esquerda, NINE_SLICE.direita, NINE_SLICE.cima, NINE_SLICE.baixo
  )
    .setOrigin(0)
    .setName("moldura")
    .setInteractive();

  const barraTitulo = scene.add.zone(0, 0, largura, ALTURA_BARRA)
    .setOrigin(0)
    .setInteractive({ draggable: true });

  const textoTitulo = criarTexto(scene, 5, 4, titulo, COR.textoClaro);

  const xBotao = largura - LADO_BOTAO - 4;
  const yBotao = Math.floor((ALTURA_BARRA - LADO_BOTAO) / 2) + 1;
  const botaoMinimizar = scene.add.image(xBotao, yBotao, "botao-fechar")
    .setOrigin(0)
    .setInteractive();

  janela.add([moldura, barraTitulo, textoTitulo, botaoMinimizar]);

  barraTitulo.on("drag", (pointer) => {
    janela.x += pointer.x - pointer.prevPosition.x;
    janela.y += pointer.y - pointer.prevPosition.y;
    janela.emit("drag", pointer);
  });

  barraTitulo.on("dragend", (pointer) => {
    janela.emit("dragend", pointer);
  });

  const trazerParaFrente = (pointer, objeto) => {
    for (let atual = objeto; atual; atual = atual.parentContainer) {
      if (atual === janela) {
        scene.children.bringToTop(janela);
        scene.children.queueDepthSort();
        return;
      }
    }
  };
  scene.input.on("gameobjectdown", trazerParaFrente);
  janela.once("destroy", () => scene.input.off("gameobjectdown", trazerParaFrente));

  botaoMinimizar.on("pointerdown", () => {
    if (fechavel) {
      janela.destroy();
      return;
    }
    janela.setVisible(!janela.visible);
  });

  return janela;
}

export const MARGEM = 9;
export const TOPO_CONTEUDO = 28;

export function larguraDaJanela(janela) {
  return janela.getByName("moldura").width;
}

export function ajustarAltura(janela, altura) {
  const moldura = janela.getByName("moldura");
  moldura.setSize(moldura.width, altura);
}

export function mostrarJanela(janela) {
  janela.setVisible(true);
  janela.scene.children.bringToTop(janela);
  janela.scene.children.queueDepthSort();
}
