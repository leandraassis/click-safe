import Phaser from "phaser";

const ESQUERDA = 80;
const LARGURA_TEXTO = 480;

const Y_BOTAO = 320;

const COR_FUNDO = 0x0c0c2a;
const ESTILO = { fontSize: "11px", fontFamily: "monospace", color: "#ffffff" };

export class CenaTextoScene extends Phaser.Scene {
  constructor() {
    super("CenaTextoScene");
  }

  init({ telas, proximaCena, dadosProximaCena }) {
    this.telas = telas;
    this.proximaCena = proximaCena;
    this.dadosProximaCena = dadosProximaCena;
    this.indice = 0;
  }

  create() {
    this.add.rectangle(0, 0, 640, 360, COR_FUNDO).setOrigin(0);

    this.conteudo = this.add.container(0, 0);

    this.criarBotaoContinuar();
    this.mostrarTela();
  }

  mostrarTela() {
    this.conteudo.removeAll(true);

    const tela = this.telas[this.indice];
    let y = 40;

    const titulo = this.add.text(320, y, tela.titulo, { ...ESTILO, fontSize: "16px" })
      .setOrigin(0.5, 0);
    this.conteudo.add(titulo);
    y += titulo.height + 16;

    tela.paragrafos.forEach((paragrafo) => {
      const texto = this.add.text(ESQUERDA, y, paragrafo, {
        ...ESTILO,
        wordWrap: { width: LARGURA_TEXTO },
        lineSpacing: 2,
      });
      this.conteudo.add(texto);
      y += texto.height + 10;
    });
  }

  criarBotaoContinuar() {
    const botao = this.add.text(320, Y_BOTAO, "[ CONTINUAR ]", {
      fontSize: "12px",
      fontFamily: "monospace",
      color: "#ffffff",
      backgroundColor: "#3a3d67",
      padding: { x: 8, y: 4 },
    })
      .setOrigin(0.5, 0)
      .setInteractive({ useHandCursor: true });

    botao.on("pointerover", () => botao.setColor("#ffff00"));
    botao.on("pointerout", () => botao.setColor("#ffffff"));
    botao.on("pointerdown", () => this.avancar());
  }

  avancar() {
    this.indice++;

    if (this.indice < this.telas.length) {
      this.mostrarTela();
      return;
    }

    this.scene.start(this.proximaCena, this.dadosProximaCena);
  }
}
