import Phaser from "phaser";
import criarJanela from "../ui/Janela.js";
import { popularJanelaEmail } from "../ui/JanelaEmail.js";
import { popularJanelaRegras } from "../ui/JanelaRegras.js";
import { popularJanelaAgenda } from "../ui/JanelaAgenda.js";
import { criarJanelaLaudo } from "../ui/JanelaLaudo.js";
import { criarJanelaBriefing } from "../ui/JanelaBriefing.js";
import { criarPapelDeParede } from "../ui/PapelDeParede.js";
import { criarBarraTarefas } from "../ui/BarraTarefas.js";
import { SelecaoManager } from "../../systems/SelecaoManager.js";
import { FilaCasos } from "../../systems/FilaCasos.js";
import { regras, dominiosOficiais } from "../../data/regras.js";
import { dias } from "../../data/dias.js";
import { contatos, rodapeAgenda, AGENDA_DESDE_O_DIA } from "../../data/agenda.js";
import { horarioDoExpediente } from "../../systems/Expediente.js";

const LAUDO_X = 24;
const LAUDO_Y = 4;
const LAUDO_DESLOCAMENTO = 8;

export class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  init({ dia = 1, fundo = 0 } = {}) {
    this.dia = dia;
    this.fundo = fundo;
    this.dadosDia = dias[dia];
  }

  preload() {
    this.load.image("pasta", "assets/paste-rules.png");
    this.load.image("lixeira", "assets/paste-rules.png");
    this.load.image("enviar", "assets/paste-rules.png");
  }

  create() {
    this.janelaRegras = null;
    this.janelaEmail = null;
    this.janelaAgenda = null;
    this.dominiosDoDia = this.dia >= AGENDA_DESDE_O_DIA ? [] : dominiosOficiais;
    this.selecaoManager = new SelecaoManager();
    this.filaCasos = new FilaCasos(this.dia, this.dadosDia.casos, this.dadosDia.multiplicador);
    this.expedienteIniciado = false;

    criarPapelDeParede(this);
    this.barraTarefas = criarBarraTarefas(this, this.dia, this.fundo, horarioDoExpediente(0, this.dadosDia.casos.length));

    this.criarIconeEnviar();
    this.criarIconeLixeira();

    this.criarIconeRegras();
    this.criarIconeEmail();
    if (this.dia >= AGENDA_DESDE_O_DIA) this.criarIconeAgenda();

    this.abrirBriefing();
  }

  abrirBriefing() {
    criarJanelaBriefing(this, this.dadosDia.briefing, () => {
      this.expedienteIniciado = true;
    });
  }

  criarIconeEnviar() {
    this.zonaEnviar = this.add.image(100, 260, "enviar").setScale(0.7);

    this.add.text(102, 280, "ENVIAR", {
      fontSize: "11px",
      fontFamily: "monospace",
    }).setOrigin(0.5);
  }  

  criarIconeLixeira() {
    this.zonaLixeira = this.add.image(540, 260, "lixeira").setScale(0.7);

    this.add.text(542, 280, "LIXEIRA", {
      fontSize: "11px",
      fontFamily: "monospace",
    }).setOrigin(0.5);
  }

  criarIconeEmail() {
    const spriteEmail = this.add.image(100, 120, "pasta").setInteractive();
    spriteEmail.setScale(0.7);
    this.configurarCursor(spriteEmail);

    this.add.text(102, 140, "EMAIL", {
      fontSize: "11px",
      fontFamily: "monospace",
    }).setOrigin(0.5);

    spriteEmail.on("pointerdown", () => {
      if (!this.expedienteIniciado) return;

      if (this.janelaEmail) {
        this.janelaEmail.setVisible(true);
      } else if (this.filaCasos.temProximo()) {
        const caso = this.filaCasos.puxarProximo();
        this.selecaoManager.definirCaso(caso);
        this.janelaEmail = criarJanela(this, 120, 24, 328, 100, "EMAIL");
        popularJanelaEmail(this, this.janelaEmail, caso, this.selecaoManager);

        this.janelaEmail.on("drag", (pointer) => {
          this.janelaEmail.setScale(this.detectarAlvo(pointer) ? 0.6 : 1);
        });

        this.janelaEmail.on("dragend", (pointer) => {
          const alvo = this.detectarAlvo(pointer);

          if (!alvo) {
            this.janelaEmail.setScale(1);
            return;
          }

          const sinais = this.selecaoManager.listarSinais();
          const resultado = this.filaCasos.submeterResposta(
            alvo,
            this.selecaoManager.totalSinaisEncontrados(),
            this.selecaoManager.totalLigacoesErradas()
          );

          this.barraTarefas.atualizarGanhos(this.fundo + this.filaCasos.pegarInfosFase().valorDia);
          
          this.barraTarefas.atualizarHorario(
            horarioDoExpediente(this.filaCasos.resultados.length, this.dadosDia.casos.length)
          );
          this.retirarEmailDaMesa();
          this.abrirLaudo(caso, resultado, sinais);

          if (!this.filaCasos.temProximo()) this.encerrarDia();
        });
      } else {
        console.log("Não há mais emails na fila");
      }
    });

  }

  detectarAlvo(pointer) {
    if (this.zonaLixeira.getBounds().contains(pointer.x, pointer.y)) return "lixeira";
    if (this.zonaEnviar.getBounds().contains(pointer.x, pointer.y)) return "enviar";
    return null;
  }

  encerrarDia() {
    const botao = this.add.text(320, 296, "[ ENCERRAR EXPEDIENTE ]", {
      fontSize: "11px",
      fontFamily: "monospace",
      color: "#ffffff",
      backgroundColor: "#0c0c2a",
      padding: { x: 8, y: 4 },
    })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    botao.on("pointerover", () => botao.setColor("#ffff00"));
    botao.on("pointerout", () => botao.setColor("#ffffff"));

    botao.on("pointerdown", () => {
      botao.destroy();
      this.scene.pause();

      this.scene.launch("ResultadoScene", {
        infos: this.filaCasos.pegarInfosFase(),
        resultados: this.filaCasos.resultados,
        avisoFimDoDia: this.dadosDia.briefing.avisoFimDoDia,
        fundoAnterior: this.fundo,
      });
    });
  }

  retirarEmailDaMesa() {
    this.janelaEmail.destroy();
    this.janelaEmail = null;
    this.selecaoManager.definirCaso(null);

    if (this.janelaRegras) {
      this.janelaRegras.destroy();
      this.janelaRegras = null;
    }
  }

  abrirLaudo(caso, resultado, sinais) {
    const deslocamento = (this.filaCasos.resultados.length - 1) * LAUDO_DESLOCAMENTO;
    criarJanelaLaudo(
      this,
      LAUDO_X + deslocamento,
      LAUDO_Y + deslocamento,
      caso,
      resultado,
      sinais
    );
  }

  criarIconeRegras() {
    const spriteRules = this.add.image(100, 75, "pasta").setInteractive();
    spriteRules.setScale(0.7);
    this.configurarCursor(spriteRules);

    this.add.text(102, 95, "REGRAS", {
      fontSize: "11px",
      fontFamily: "monospace",
    }).setOrigin(0.5);

    spriteRules.on("pointerdown", () => {
      if (this.janelaRegras) {
        this.janelaRegras.setVisible(true);
      } else {
        this.janelaRegras = criarJanela(this, 410, 40, 220, 100, "REGRAS");
        const regrasDoDia = regras.filter((regra) => regra.desdeODia <= this.dia);
        popularJanelaRegras(this, this.janelaRegras, regrasDoDia, this.dominiosDoDia, this.selecaoManager);
      }
    });
  }

  criarIconeAgenda() {
    const spriteAgenda = this.add.image(100, 165, "pasta").setInteractive();
    spriteAgenda.setScale(0.7);
    this.configurarCursor(spriteAgenda);

    this.add.text(102, 185, "AGENDA", {
      fontSize: "11px",
      fontFamily: "monospace",
    }).setOrigin(0.5);

    spriteAgenda.on("pointerdown", () => {
      if (this.janelaAgenda) {
        this.janelaAgenda.setVisible(true);
      } else {
        this.janelaAgenda = criarJanela(this, 254, 4, 380, 100, "AGENDA DE CONTATOS DA VILA");
        popularJanelaAgenda(this, this.janelaAgenda, contatos, rodapeAgenda);
      }
    });
  }

  configurarCursor(sprite) {
    sprite.on("pointerover", () => {
      this.game.canvas.style.cursor = "pointer";
    });
    sprite.on("pointerout", () => {
      this.game.canvas.style.cursor = "default";
    });
  }
}