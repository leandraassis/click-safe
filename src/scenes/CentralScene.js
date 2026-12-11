import Phaser from "phaser";
import criarJanela, { MARGEM, TOPO_CONTEUDO, ajustarAltura } from "../ui/Janela.js";
import { criarBotao } from "../ui/Botao.js";
import { COR, criarTexto } from "../config/tema.js";
import { sairComFade } from "../ui/Efeitos.js";
import { creditos, rodapeCreditos } from "../../data/creditos.js";

const LARGURA = 220;
const LARGURA_BOTAO = LARGURA - MARGEM * 2;
const ALTURA_BOTAO = 20;
const ESPACO = 6;
const ALTURA_AREA = 340; // a área acima da barra de tarefas, pra centralizar a janela

const LARGURA_CREDITOS = 400;
const LARGURA_BOTAO_VOLTAR = 140;

export class CentralScene extends Phaser.Scene {
  constructor() {
    super("CentralScene");
  }

  create() {
    this.saindo = false;
    this.conteudo = [];

    this.add.rectangle(0, 0, 640, 360, COR.fundoNoite, 0.6).setOrigin(0);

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

  abrirJanela(largura, titulo, aoFechar) {
    const anterior = this.janela;
    this.janela = null;
    anterior?.destroy();
    this.conteudo = [];
    this.botaoTelaCheia = null;

    const janela = criarJanela(this, (640 - largura) / 2, 0, largura, 100, titulo, true);
    this.janela = janela;
    janela.once("destroy", () => {
      if (this.saindo || this.janela !== janela) return;
      this.janela = null;
      aoFechar();
    });
  }

  encaixarJanela(alturaConteudo) {
    const altura = alturaConteudo + MARGEM;
    ajustarAltura(this.janela, altura);
    this.janela.y = Math.floor((ALTURA_AREA - altura) / 2);
  }

  mostrarMenu() {
    this.abrirJanela(LARGURA, "CENTRAL", () => this.continuar());
    let y = TOPO_CONTEUDO - 4;
    this.adicionarBotao(y, "Continuar", () => this.continuar());
    y += ALTURA_BOTAO + ESPACO;

    this.botaoTelaCheia = this.adicionarBotao(y, this.textoTelaCheia(), () => this.scale.toggleFullscreen());
    y += ALTURA_BOTAO + ESPACO;
    this.adicionarBotao(y, "Créditos", () => this.mostrarCreditos());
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

  mostrarCreditos() {
    this.abrirJanela(LARGURA_CREDITOS, "CRÉDITOS", () => this.mostrarMenu());
    const larguraTexto = LARGURA_CREDITOS - MARGEM * 2;
    let y = TOPO_CONTEUDO;

    const escrever = (texto, cor, espacoDepois) => {
      const textoObj = criarTexto(this, MARGEM, y, texto, cor, { larguraMaxima: larguraTexto });
      this.janela.add(textoObj);
      y += textoObj.height + espacoDepois;
    };

    creditos.forEach(({ rotulo, texto }) => {
      escrever(`${rotulo}:`, COR.textoFraco, 2);
      escrever(texto, COR.texto, ESPACO + 2);
    });
    escrever(rodapeCreditos, COR.textoFraco, ESPACO + 2);

    const xBotao = Math.floor((LARGURA_CREDITOS - LARGURA_BOTAO_VOLTAR) / 2);
    const botao = criarBotao(this, xBotao, y, "Voltar", () => this.mostrarMenu(), {
      largura: LARGURA_BOTAO_VOLTAR,
      altura: ALTURA_BOTAO,
    });
    this.janela.add([botao.fundo, botao.texto]);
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
    sairComFade(this, () => {
      this.scene.stop("MainScene");
      this.scene.start("InicioScene");
    });
  }
}
