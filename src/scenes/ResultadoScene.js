import Phaser from "phaser";
import { META_FUNDO_CIRURGIA } from "../../systems/FilaCasos.js";
import { formatarValor } from "../ui/formatarValor.js";
import { montarFimDoDia } from "../../systems/Progressao.js";
import { ULTIMO_DIA } from "../../data/dias.js";

const ESQUERDA = 110;
const DIREITA = 530;
const LARGURA_BARRA = 300;

const COR_TEXTO = "#ffffff";
const COR_POSITIVO = "#00ff00";
const COR_APAGADA = "#c8c8d8";
const COR_NEGATIVO = "#ff6666";
const COR_CHEFIA = "#ffcc66";

const ESTILO = { fontSize: "11px", fontFamily: "monospace", color: COR_TEXTO };

function corDoValor(valor) {
  if (valor > 0) return COR_POSITIVO;
  if (valor < 0) return COR_NEGATIVO;
  return COR_APAGADA;
}

export class ResultadoScene extends Phaser.Scene {
  constructor() {
    super("ResultadoScene");
  }

  init({ infos, resultados, avisoFimDoDia, fundoAnterior = 0 }) {
    this.infos = infos;
    this.resultados = resultados;
    this.avisoFimDoDia = avisoFimDoDia;
    this.fundo = fundoAnterior + infos.valorDia;
  }

  create() {
    this.aplicarBlurNaFase();

    this.add.rectangle(0, 0, 640, 360, 0x000000, 0.7).setOrigin(0).setInteractive();

    let y = 22;

    const titulo = this.add.text(320, y, `FIM DO EXPEDIENTE: DIA ${this.infos.faseId}`, {
      ...ESTILO,
      fontSize: "16px",
    }).setOrigin(0.5, 0);
    y += titulo.height + 8;

    const acertos = this.add.text(
      320,
      y,
      `Acertos: ${this.infos.acertos} de ${this.infos.total} (${this.infos.percentual}%)`,
      ESTILO
    ).setOrigin(0.5, 0);
    y += acertos.height + 10;

    this.resultados.forEach((resultado) => {
      y = this.escreverLinha(y, this.descreverCaso(resultado), resultado.valor);
    });

    y += 3;
    this.add.rectangle(ESQUERDA, y, DIREITA - ESQUERDA, 1, 0xc8c8d8).setOrigin(0);
    y += 6;

    y = this.escreverLinha(y, "Total do dia", this.infos.valorDia);

    if (this.infos.descontosRelevados > 0) {
      y = this.escreverLinha(
        y,
        "Descontos relevados (período de experiência)",
        this.infos.descontosRelevados,
        COR_APAGADA
      );
    }

    y = this.desenharFundo(y + 10);

    if (this.avisoFimDoDia) {
      const aviso = this.add.text(320, y, `Chefia: "${this.avisoFimDoDia}"`, {
        ...ESTILO,
        color: COR_CHEFIA,
        align: "center",
        wordWrap: { width: DIREITA - ESQUERDA },
      }).setOrigin(0.5, 0);
      y += aviso.height + 12;
    }

    this.criarBotaoProximoDia(y);
  }

  escreverLinha(y, texto, valor, cor) {
    const esquerda = this.add.text(ESQUERDA, y, texto, { ...ESTILO, color: cor ?? COR_TEXTO });
    this.add.text(DIREITA, y, formatarValor(valor), { ...ESTILO, color: cor ?? corDoValor(valor) })
      .setOrigin(1, 0);
    return y + esquerda.height + 3;
  }

  descreverCaso(resultado) {
    const veredito = resultado.correta ? "ACERTOU" : "ERROU";
    const tipo = resultado.ehPhishing ? "golpe" : "legítimo";
    const destino = resultado.decisao === "lixeira" ? "na lixeira" : "enviado";
    const sinais = resultado.ehPhishing
      ? `sinais ${resultado.sinaisEncontrados}/${resultado.totalSinais}`
      : "";

    return (
      resultado.encaminhadoPor.padEnd(13) +
      veredito.padEnd(9) +
      `${tipo} ${destino}`.padEnd(20) +
      sinais
    );
  }

  desenharFundo(y) {
    const fundo = this.fundo;

    const texto = this.add.text(
      320,
      y,
      `Fundo da cirurgia: ${formatarValor(fundo)} de ${formatarValor(META_FUNDO_CIRURGIA)}`,
      ESTILO
    ).setOrigin(0.5, 0);
    y += texto.height + 4;

    const proporcao = Math.min(fundo / META_FUNDO_CIRURGIA, 1);
    const x = 320 - LARGURA_BARRA / 2;

    this.add.rectangle(x, y, LARGURA_BARRA, 8).setOrigin(0).setStrokeStyle(1, 0xffffff);
    if (proporcao > 0) {
      this.add.rectangle(x, y, LARGURA_BARRA * proporcao, 8, 0x00ff00).setOrigin(0);
    }

    return y + 8 + 10;
  }

  criarBotaoProximoDia(y) {
    const rotulo = this.infos.faseId < ULTIMO_DIA ? "[ PRÓXIMO DIA ]" : "[ CONTINUAR ]";

    const botao = this.add.text(320, y, rotulo, {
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

    botao.on("pointerdown", () => {
      const fimDoDia = montarFimDoDia(this.infos.faseId, this.fundo);
      this.scene.start("CenaTextoScene", fimDoDia);
      this.scene.stop("MainScene");
    });
  }

  aplicarBlurNaFase() {
    const cameraFase = this.scene.get("MainScene").cameras.main;

    const blur = cameraFase.filters?.internal.addBlur(1, 2, 2, 1);
    if (!blur) return;

    this.events.once("shutdown", () => {
      cameraFase.filters?.internal.remove(blur);
    });
  }
}
