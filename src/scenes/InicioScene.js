import Phaser from "phaser";
import { prologo } from "../../data/historia.js";
import { FONTE } from "../config/tema.js";

export class InicioScene extends Phaser.Scene {
  constructor() {
    super("InicioScene");
  }
  
  preload() {
    this.load.bitmapFont(FONTE.chave, FONTE.imagem, FONTE.dados);
    this.load.image("janela", "assets/ui/janela.png");
    this.load.image("botao-fechar", "assets/ui/botao-fechar.png");
  }

  create() {
    this.scene.start("CenaTextoScene", {
      telas: prologo,
      proximaCena: "MainScene",
    });
  }
}
