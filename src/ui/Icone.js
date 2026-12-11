import { COR, CURSOR, criarTexto } from "../config/tema.js";

const LADO_ICONE = 32;
const ESPACO_ROTULO = 2;
const ALTURA_ROTULO = 14;
const LARGURA_AREA = 60;
const FOLGA = 2;

export function criarIcone(scene, xCentro, yTopo, chave, rotulo) {
  scene.add.image(xCentro - LADO_ICONE / 2, yTopo, chave).setOrigin(0);

  const yRotulo = yTopo + LADO_ICONE + ESPACO_ROTULO;
  const texto = criarTexto(scene, 0, yRotulo, rotulo, COR.textoClaro);
  texto.setX(Math.floor(xCentro - texto.width / 2));

  return scene.add.zone(xCentro - LARGURA_AREA / 2, yTopo - FOLGA, LARGURA_AREA,
    LADO_ICONE + ESPACO_ROTULO + ALTURA_ROTULO + FOLGA * 2)
    .setOrigin(0)
    .setInteractive({ cursor: CURSOR.mao });
}
