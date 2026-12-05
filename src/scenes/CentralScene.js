import Phaser from "phaser";
import criarJanela, { MARGEM, TOPO_CONTEUDO, ajustarAltura } from "../ui/Janela.js";
import { criarBotao } from "../ui/Botao.js";
import { COR, criarTexto } from "../config/tema.js";

const LARGURA = 220;
const LARGURA_BOTAO = LARGURA - MARGEM * 2;
const ALTURA_BOTAO = 20;
const ESPACO = 6;
const ALTURA_AREA = 340; // a área acima da barra de tarefas, pra centralizar a janela

export class CentralScene extends Phaser.Scene {
  constructor() {
    super("CentralScene");
  }

  create() {
    this.saindo = false;
    this.conteudo = [];

    this.add.rectangle(0, 0, 640, 360, COR.fundoNoite, 0.6).setOrigin(0);

    this.janela = criarJanela(this, (640 - LARGURA) / 2, 0, LARGURA, 100, "CENTRAL", true);
    this.janela.once("destroy", () => {
      if (!this.saindo) this.continuar();
    });

    const atualizarTelaCheia = () => this.botaoTelaCheia?.trocarTexto(this.textoTelaCheia());
    this.scale.on("enterfullscreen", atualizarTelaCheia);
    this.scale.on("leavefullscreen", atualizarTelaCheia);
    this.events.once("shutdown", () => {
      this.scale.off("enterfullscreen", atualizarTelaCheia);
      this.scale.off("leavefullscreen", atualizarTelaCheia);
    });

    this.mostrarMenu();
  }

  textoTelaCheia() {
    return this.scale.isFullscreen ? "Tela cheia: ligada" : "Tela cheia: desligada";
  }

  limparConteudo() {
    this.conteudo.forEach((objeto) => objeto.destroy());
    this.conteudo = [];
    this.botaoTelaCheia = null;
  }

  adicionarBotao(y, texto, aoClicar, opcoes = {}) {
    const botao = criarBotao(this, MARGEM, y, texto, aoClicar, { largura: LARGURA_BOTAO, altura: ALTURA_BOTAO, ...opcoes });
    this.janela.add([botao.fundo, botao.texto]);
    this.conteudo.push(botao.fundo, botao.texto);
    return botao;
  }

  encaixarJanela(alturaConteudo) {
    const altura = alturaConteudo + MARGEM;
    ajustarAltura(this.janela, altura);
    this.janela.y = Math.floor((ALTURA_AREA - altura) / 2);
  }

  mostrarMenu() {
    this.limparConteudo();
    let y = TOPO_CONTEUDO - 4;
    this.adicionarBotao(y, "Continuar", () => this.continuar());
    y += ALTURA_BOTAO + ESPACO;

    this.botaoTelaCheia = this.adicionarBotao(y, this.textoTelaCheia(), () => this.scale.toggleFullscreen(), {
      evento: "pointerup",
    });
    y += ALTURA_BOTAO + ESPACO;
    this.adicionarBotao(y, "Voltar ao início", () => this.mostrarConfirmacao());
    y += ALTURA_BOTAO;
    this.encaixarJanela(y);
  }

  mostrarConfirmacao() {
    this.limparConteudo();
    let y = TOPO_CONTEUDO;
    const aviso = criarTexto(this, MARGEM, y, "Voltar ao início? O progresso deste dia será perdido.", COR.texto, {
      larguraMaxima: LARGURA_BOTAO,
    });
    this.janela.add(aviso);
    this.conteudo.push(aviso);
    y += aviso.height + ESPACO + 2;
    this.adicionarBotao(y, "Sim, voltar", () => this.voltarAoInicio());
    y += ALTURA_BOTAO + ESPACO;
    this.adicionarBotao(y, "Não", () => this.mostrarMenu());
    y += ALTURA_BOTAO;
    this.encaixarJanela(y);
  }

  continuar() {
    this.saindo = true;
    this.scene.resume("MainScene");
    this.scene.stop();
  }

  voltarAoInicio() {
    this.saindo = true;
    this.scene.stop("MainScene");
    this.scene.start("InicioScene");
  }
}
