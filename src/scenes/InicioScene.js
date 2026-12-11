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
    this.load.image("papel-de-parede", "assets/ui/papel-de-parede.png");
    this.load.image("barra-tarefas", "assets/ui/barra-tarefas.png");
    this.load.image("botao", "assets/ui/botao.png");
    this.load.image("botao-pressionado", "assets/ui/botao-pressionado.png");
    this.load.image("bandeja", "assets/ui/bandeja.png");

    for (const nome of ["regras", "email", "celular", "agenda", "enviar", "lixeira"]) {
      this.load.image(`icone-${nome}`, `assets/icones/${nome}.png`);
    }

    for (const nome of ["tiago", "gui"]) {
      this.load.image(`foto-${nome}`, `assets/fotos/${nome}.png`);
    }
  }

  create() {
    this.scene.start("CenaTextoScene", {
      telas: prologo,
      proximaCena: "MainScene",
      dadosProximaCena: { dia: 1, fundo: 0 },
    });
  }
}
