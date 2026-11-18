import Phaser from "phaser";
import { prologo } from "../../data/historia.js";

export class InicioScene extends Phaser.Scene {
  constructor() {
    super("InicioScene");
  }

  create() {
    this.scene.start("CenaTextoScene", {
      telas: prologo,
      proximaCena: "MainScene",
    });
  }
}
