import Phaser from "phaser";
import { MainScene } from "./scenes/MainScene";
import { ResultadoScene } from "./scenes/ResultadoScene";
import { InicioScene } from "./scenes/InicioScene";
import { CenaTextoScene } from "./scenes/CenaTextoScene";
import { CentralScene } from "./scenes/CentralScene";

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
  scene: [InicioScene, CenaTextoScene, MainScene, ResultadoScene, CentralScene],
};

new Phaser.Game(config);
