import Phaser from "phaser";
import { prologo } from "../../data/historia.js";
import criarJanela, { ajustarAltura } from "../ui/Janela.js";
import { criarBotao } from "../ui/Botao.js";
import { COR, FONTE, criarTexto } from "../config/tema.js";
import { entrarComFade, sairComFade } from "../ui/Efeitos.js";

const LARGURA = 300;
const TOPO = 30;
const LARGURA_BOTAO = 160;
const ALTURA_BOTAO = 20;
const ESPACO = 6;
const MARGEM_BAIXO = 14;
const TAMANHO_TITULO = FONTE.grande * 2;

export class TituloScene extends Phaser.Scene {
  constructor() {
    super("TituloScene");
  }

  create() {
    this.saindo = false;
    this.criarFundo();

    this.janela = criarJanela(this, (640 - LARGURA) / 2, 0, LARGURA, 100, "CENTRAL DE TRIAGEM");
    this.janela.getAt(3).setVisible(false).disableInteractive();

    let y = TOPO;
    const titulo = criarTexto(this, 0, y, "Click Safe", COR.link, { tamanho: TAMANHO_TITULO });
    titulo.x = Math.floor((LARGURA - titulo.width) / 2);
    y += titulo.height + ESPACO;

    const subtitulo = criarTexto(this, 0, y, "Um jogo sobre golpes digitais", COR.textoFraco);
    subtitulo.x = Math.floor((LARGURA - subtitulo.width) / 2);
    y += subtitulo.height + ESPACO * 3;
    this.janela.add([titulo, subtitulo]);

    const xBotao = Math.floor((LARGURA - LARGURA_BOTAO) / 2);
    const jogar = criarBotao(this, xBotao, y, "Jogar", () => this.jogar(), { largura: LARGURA_BOTAO, altura: ALTURA_BOTAO });
    y += ALTURA_BOTAO + ESPACO;
    this.botaoTelaCheia = criarBotao(this, xBotao, y, this.textoTelaCheia(), () => this.scale.toggleFullscreen(), {
      largura: LARGURA_BOTAO,
      altura: ALTURA_BOTAO,
    });
    y += ALTURA_BOTAO + MARGEM_BAIXO;
    this.janela.add([jogar.fundo, jogar.texto, this.botaoTelaCheia.fundo, this.botaoTelaCheia.texto]);
    ajustarAltura(this.janela, y);
    this.janela.y = Math.floor((360 - y) / 2) - 8;

    const rodape = criarTexto(this, 0, 0, "Atividade de extensão, 2026", COR.textoSuave);
    rodape.setPosition(Math.floor((640 - rodape.width) / 2), 360 - rodape.height - 10);

    const atualizarTelaCheia = () => this.botaoTelaCheia.trocarTexto(this.textoTelaCheia());
    this.scale.on("enterfullscreen", atualizarTelaCheia);
    this.scale.on("leavefullscreen", atualizarTelaCheia);
    this.events.once("shutdown", () => {
      this.scale.off("enterfullscreen", atualizarTelaCheia);
      this.scale.off("leavefullscreen", atualizarTelaCheia);
    });

    entrarComFade(this);
  }

  criarFundo() {
    if (!this.textures.exists("fundo-pontos")) {
      const desenho = this.make.graphics({ add: false });
      desenho.fillStyle(COR.fundoEscuro).fillRect(0, 0, 8, 16);
      desenho.fillStyle(COR.fundoMedio).fillRect(0, 0, 1, 1).fillRect(4, 8, 1, 1);
      desenho.generateTexture("fundo-pontos", 8, 16);
      desenho.destroy();
    }
    this.add.tileSprite(0, 0, 640, 360, "fundo-pontos").setOrigin(0);
  }

  textoTelaCheia() {
    return this.scale.isFullscreen ? "Tela cheia: ligada" : "Tela cheia: desligada";
  }

  jogar() {
    if (this.saindo) return;
    this.saindo = true;
    sairComFade(this, () =>
      this.scene.start("CenaTextoScene", {
        telas: prologo,
        proximaCena: "MainScene",
        dadosProximaCena: { dia: 1, fundo: 0 },
      })
    );
  }
}
