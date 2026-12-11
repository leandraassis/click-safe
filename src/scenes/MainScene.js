import Phaser from "phaser";
import criarJanela, { mostrarJanela } from "../ui/Janela.js";
import { popularJanelaEmail } from "../ui/JanelaEmail.js";
import { popularJanelaCelular } from "../ui/JanelaCelular.js";
import { popularJanelaRegras } from "../ui/JanelaRegras.js";
import { popularJanelaAgenda } from "../ui/JanelaAgenda.js";
import { criarJanelaLaudo } from "../ui/JanelaLaudo.js";
import { criarJanelaBriefing } from "../ui/JanelaBriefing.js";
import { criarPapelDeParede } from "../ui/PapelDeParede.js";
import { criarBarraTarefas } from "../ui/BarraTarefas.js";
import { criarIcone } from "../ui/Icone.js";
import { animarEnvio, mostrarGanho, entrarComFade } from "../ui/Efeitos.js";
import { SelecaoManager } from "../../systems/SelecaoManager.js";
import { FilaCasos } from "../../systems/FilaCasos.js";
import { regras, dominiosOficiais } from "../../data/regras.js";
import { dias } from "../../data/dias.js";
import { contatosDoDia, tituloDaAgenda, rodapeAgenda, AGENDA_DESDE_O_DIA } from "../../data/agenda.js";
import { horarioDoExpediente } from "../../systems/Expediente.js";
import { COR } from "../config/tema.js";

const AVISOS_CONFERENCIA = {
  confirmado: ["SINAL CONFIRMADO", COR.seguroClaro],
  errado: ["NAO E ESTE SINAL", COR.perigo],
  repetido: ["JA MARCADO", COR.destaque],
};

const LAUDO_X = 70;
const LAUDO_Y = 4;
const LAUDO_DESLOCAMENTO = 8;

const METADE_ICONE = 16;
const ESCALA_SOBRE_ALVO = 0.6;
const ALTURA_GANHO = 14;

const ICONES = {
  regras: [36, 14],
  email: [36, 68],
  agenda: [36, 122],
  enviar: [36, 284],
  lixeira: [604, 284],
};

const JANELAS = {
  regras: [70, 8, 234],
  email: [308, 8, 328],
  celular: [342, 8, 240],
  agenda: [70, 4, 380],
};

export class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  init({ dia = 1, fundo = 0 } = {}) {
    this.dia = dia;
    this.fundo = fundo;
    this.dadosDia = dias[dia];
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
    this.barraTarefas = criarBarraTarefas(
      this, this.dia, this.fundo, horarioDoExpediente(0, this.dadosDia.casos.length),
      () => this.abrirCentral()
    );

    this.selecaoManager.on("resultado", ({ acerto, repetido }) => {
      const tipo = !acerto ? "errado" : repetido ? "repetido" : "confirmado";
      this.barraTarefas.mostrarAviso(...AVISOS_CONFERENCIA[tipo]);
    });

    this.criarIconeEnviar();
    this.criarIconeLixeira();

    this.criarIconeRegras();
    this.criarIconeEmail();
    if (this.dia >= AGENDA_DESDE_O_DIA) this.criarIconeAgenda();

    this.abrirBriefing();
    entrarComFade(this);
  }

  abrirCentral() {
    this.scene.pause();
    this.scene.launch("CentralScene");
  }

  abrirBriefing() {
    criarJanelaBriefing(this, this.dadosDia.briefing, () => {
      this.expedienteIniciado = true;
    });
  }

  criarIconeEnviar() {
    this.zonaEnviar = criarIcone(this, ...ICONES.enviar, "icone-enviar", "ENVIAR");
  }

  criarIconeLixeira() {
    this.zonaLixeira = criarIcone(this, ...ICONES.lixeira, "icone-lixeira", "LIXEIRA");
  }

  criarIconeEmail() {
    const celular = Boolean(this.dadosDia.celular);
    const areaEmail = celular
      ? criarIcone(this, ...ICONES.email, "icone-celular", "CELULAR")
      : criarIcone(this, ...ICONES.email, "icone-email", "EMAIL");

    areaEmail.on("pointerdown", () => {
      if (!this.expedienteIniciado) return;

      if (this.janelaEmail) {
        mostrarJanela(this.janelaEmail);
      } else if (this.filaCasos.temProximo()) {
        const caso = this.filaCasos.puxarProximo();
        this.selecaoManager.definirCaso(caso);
        if (celular) {
          this.janelaEmail = criarJanela(this, ...JANELAS.celular, 100, "CELULAR");
          popularJanelaCelular(this, this.janelaEmail, caso, this.selecaoManager);
        } else {
          this.janelaEmail = criarJanela(this, ...JANELAS.email, 100, "EMAIL");
          popularJanelaEmail(this, this.janelaEmail, caso, this.selecaoManager);
        }

        this.janelaEmail.on("drag", () => {
          this.janelaEmail.setScale(this.detectarAlvo(this.janelaEmail) ? ESCALA_SOBRE_ALVO : 1);
        });

        this.janelaEmail.on("dragend", () => {
          const alvo = this.detectarAlvo(this.janelaEmail);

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

          const [xIcone, yIcone] = ICONES[alvo];
          animarEnvio(this, this.janelaEmail, xIcone, yIcone + METADE_ICONE, () => {
            mostrarGanho(this, xIcone, yIcone - ALTURA_GANHO, resultado.valor);
            this.barraTarefas.contarGanhos(this.fundo + this.filaCasos.pegarInfosFase().valorDia);
            this.barraTarefas.atualizarHorario(
              horarioDoExpediente(this.filaCasos.resultados.length, this.dadosDia.casos.length)
            );
            this.abrirLaudo(caso, resultado, sinais);
            if (this.janelaEmail) mostrarJanela(this.janelaEmail);

            if (!this.filaCasos.temProximo()) this.encerrarDia();
          });
          this.retirarEmailDaMesa();
        });
      } else {
        console.log("Não há mais emails na fila");
      }
    });

  }

  detectarAlvo(janela) {
    const moldura = janela.getByName("moldura");
    const area = new Phaser.Geom.Rectangle(
      janela.x, janela.y, moldura.width * ESCALA_SOBRE_ALVO, moldura.height * ESCALA_SOBRE_ALVO
    );
    const encosta = (zona) => Phaser.Geom.Intersects.RectangleToRectangle(area, zona.getBounds());

    if (encosta(this.zonaLixeira)) return "lixeira";
    if (encosta(this.zonaEnviar)) return "enviar";
    return null;
  }

  encerrarDia() {
    this.barraTarefas.mostrarEncerrar(() => {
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
    const areaRegras = criarIcone(this, ...ICONES.regras, "icone-regras", "REGRAS");

    areaRegras.on("pointerdown", () => {
      if (this.janelaRegras) {
        mostrarJanela(this.janelaRegras);
      } else {
        this.janelaRegras = criarJanela(this, ...JANELAS.regras, 100, "REGRAS");
        const regrasDoDia = regras.filter((regra) => regra.desdeODia <= this.dia);
        popularJanelaRegras(this, this.janelaRegras, regrasDoDia, this.dominiosDoDia, this.selecaoManager);
      }
    });
  }

  criarIconeAgenda() {
    const areaAgenda = criarIcone(this, ...ICONES.agenda, "icone-agenda", "AGENDA");

    areaAgenda.on("pointerdown", () => {
      if (this.janelaAgenda) {
        mostrarJanela(this.janelaAgenda);
      } else {
        const celular = Boolean(this.dadosDia.celular);
        this.janelaAgenda = criarJanela(this, ...JANELAS.agenda, 100, tituloDaAgenda(celular));
        popularJanelaAgenda(this, this.janelaAgenda, contatosDoDia(this.dia, celular), rodapeAgenda);
      }
    });
  }
}