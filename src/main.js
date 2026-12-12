import Phaser from "phaser";
import { MainScene } from "./scenes/MainScene";
import { ResultadoScene } from "./scenes/ResultadoScene";
import { InicioScene } from "./scenes/InicioScene";
import { TituloScene } from "./scenes/TituloScene";
import { CenaTextoScene } from "./scenes/CenaTextoScene";
import { CentralScene } from "./scenes/CentralScene";
import { CURSOR } from "./config/tema.js";

const config = {
  type: Phaser.AUTO,
  width: 640,
  height: 360,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    snap: { width: 640, height: 360 },
    min: { width: 640, height: 360 },
  },
  pixelArt: true,
  scene: [InicioScene, TituloScene, CenaTextoScene, MainScene, ResultadoScene, CentralScene],
  callbacks: {
    postBoot: (game) => game.input.setDefaultCursor(CURSOR.seta),
  },
};

new Phaser.Game(config);
