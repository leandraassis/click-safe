import Phaser from "phaser";
import { META_FUNDO_CIRURGIA } from "../../systems/FilaCasos.js";
import { formatarValor } from "../ui/formatarValor.js";
import { montarFimDoDia } from "../../systems/Progressao.js";
import { ULTIMO_DIA } from "../../data/dias.js";

import criarJanela, { MARGEM, TOPO_CONTEUDO, ajustarAltura } from "../ui/Janela.js";
import { criarBotao } from "../ui/Botao.js";
import { COR, criarTexto } from "../config/tema.js";
import { sairComFade } from "../ui/Efeitos.js";

const LARGURA = 460;
const LARGURA_CONTEUDO = LARGURA - MARGEM * 2;
const ALTURA_AREA = 340;
const ESPACO_LINHA = 3;
const ESPACO_COLUNA = 12;
const ALTURA_BARRA = 8;
const LARGURA_BOTAO = 140;
const ALTURA_BOTAO = 20;
const PADDING_NOTA = 6;
const ESPERA_BARRA = 300;
const DURACAO_BARRA = 900;

function corDoValor(valor) {
  if (valor > 0) return COR.seguro;
  if (valor < 0) return COR.perigo;
  return COR.textoFraco;
}

export class ResultadoScene extends Phaser.Scene {
  constructor() {
    super("ResultadoScene");
  }

  init({ infos, resultados, avisoFimDoDia, fundoAnterior = 0 }) {
    this.infos = infos;
    this.resultados = resultados;
    this.avisoFimDoDia = avisoFimDoDia;
    this.fundoAnterior = fundoAnterior;
    this.fundo = fundoAnterior + infos.valorDia;
  }

  create() {
    this.aplicarBlurNaFase();
    this.saindo = false;

    this.add.rectangle(0, 0, 640, 360, COR.fundoNoite, 0.6).setOrigin(0).setInteractive();

    this.janela = criarJanela(this, (640 - LARGURA) / 2, 0, LARGURA, 100, `FIM DO EXPEDIENTE: DIA ${this.infos.faseId}`, true);
    this.janela.once("destroy", () => {
      if (!this.saindo) this.seguir();
    });

    let y = TOPO_CONTEUDO;

    y = this.escrever(
      MARGEM,
      y,
      `Acertos: ${this.infos.acertos} de ${this.infos.total} (${this.infos.percentual}%)`,
      COR.texto
    ) + 6;

    y = this.desenharTabela(y);

    y += 2;
    this.janela.add(this.add.rectangle(MARGEM, y, LARGURA_CONTEUDO, 1, COR.moldura).setOrigin(0));
    y += 5;

    y = this.escreverLinha(y, "Total do dia", this.infos.valorDia);

    if (this.infos.descontosRelevados > 0) {
      y = this.escreverLinha(
        y,
        "Descontos relevados (período de experiência)",
        this.infos.descontosRelevados,
        COR.textoFraco
      );
    }

    y = this.desenharFundo(y + 8);

    if (this.avisoFimDoDia) {
      y = this.desenharAviso(y);
    }

    y = this.criarBotaoSeguir(y);

    const altura = y + MARGEM;
    ajustarAltura(this.janela, altura);
    this.janela.y = Math.max(0, Math.floor((ALTURA_AREA - altura) / 2));
  }

  escrever(x, y, texto, cor, opcoes) {
    const textoObj = criarTexto(this, x, y, texto, cor, opcoes);
    this.janela.add(textoObj);
    return y + textoObj.height + ESPACO_LINHA;
  }

  escreverLinha(y, texto, valor, cor) {
    this.escrever(MARGEM, y, texto, cor ?? COR.texto);
    const valorObj = criarTexto(this, 0, y, formatarValor(valor), cor ?? corDoValor(valor));
    valorObj.x = MARGEM + LARGURA_CONTEUDO - valorObj.width;
    this.janela.add(valorObj);
    return y + valorObj.height + ESPACO_LINHA;
  }

  celulasDoCaso(resultado) {
    const tipo = resultado.ehPhishing ? "golpe" : "legítimo";
    const destino = resultado.decisao === "lixeira" ? "na lixeira" : "enviado";
    return [
      { texto: resultado.encaminhadoPor, cor: COR.texto },
      {
        texto: resultado.correta ? "Acertou" : "Errou",
        cor: resultado.correta ? COR.seguro : COR.perigo,
      },
      { texto: `${tipo} ${destino}`, cor: COR.texto },
      {
        texto: resultado.ehPhishing ? `sinais ${resultado.sinaisEncontrados}/${resultado.totalSinais}` : "",
        cor: COR.textoFraco,
      },
    ];
  }

  desenharTabela(y) {
    const linhas = this.resultados.map((resultado) =>
      this.celulasDoCaso(resultado).map(({ texto, cor }) => criarTexto(this, 0, 0, texto, cor))
    );

    const xColunas = [MARGEM];
    for (let coluna = 1; coluna < linhas[0].length; coluna++) {
      const maisLarga = Math.max(...linhas.map((celulas) => celulas[coluna - 1].width));
      xColunas.push(xColunas[coluna - 1] + maisLarga + ESPACO_COLUNA);
    }

    linhas.forEach((celulas, i) => {
      celulas.forEach((celula, coluna) => celula.setPosition(xColunas[coluna], y));
      this.janela.add(celulas);

      const valor = this.resultados[i].valor;
      const valorObj = criarTexto(this, 0, y, formatarValor(valor), corDoValor(valor));
      valorObj.x = MARGEM + LARGURA_CONTEUDO - valorObj.width;
      this.janela.add(valorObj);

      y += valorObj.height + ESPACO_LINHA;
    });

    return y;
  }

  desenharFundo(y) {
    const textoDoFundo = (valor) => `Fundo da cirurgia: ${formatarValor(valor)} de ${formatarValor(META_FUNDO_CIRURGIA)}`;
    const textoFundo = criarTexto(this, MARGEM, y, textoDoFundo(this.fundoAnterior), COR.texto);
    this.janela.add(textoFundo);
    y += textoFundo.height + ESPACO_LINHA + 1;

    this.janela.add(
      this.add.rectangle(MARGEM, y, LARGURA_CONTEUDO, ALTURA_BARRA, COR.fundoEscuro).setOrigin(0)
    );
    const preenchimento = this.add.rectangle(MARGEM, y, 0, ALTURA_BARRA, COR.destaque).setOrigin(0);
    this.janela.add(preenchimento);

    const mostrarFundo = (valor) => {
      const proporcao = Phaser.Math.Clamp(valor / META_FUNDO_CIRURGIA, 0, 1);
      preenchimento.setSize(Math.floor(LARGURA_CONTEUDO * proporcao), ALTURA_BARRA);
      textoFundo.setText(textoDoFundo(valor));
    };
    mostrarFundo(this.fundoAnterior);

    this.tweens.addCounter({
      from: this.fundoAnterior,
      to: this.fundo,
      delay: ESPERA_BARRA,
      duration: DURACAO_BARRA,
      ease: "Quad.easeOut",
      onUpdate: (tween) => mostrarFundo(Math.round(tween.getValue())),
      onComplete: () => mostrarFundo(this.fundo),
    });

    return y + ALTURA_BARRA + 10;
  }

  desenharAviso(y) {
    const texto = criarTexto(this, MARGEM + PADDING_NOTA, y + PADDING_NOTA, `Chefia: "${this.avisoFimDoDia}"`, COR.texto, {
      larguraMaxima: LARGURA_CONTEUDO - PADDING_NOTA * 2,
    });
    const alturaNota = texto.height + PADDING_NOTA * 2;

    const papel = this.add.rectangle(MARGEM, y, LARGURA_CONTEUDO, alturaNota, COR.papelNota)
      .setOrigin(0)
      .setStrokeStyle(1, COR.bordaNota);

    this.janela.add([papel, texto]);
    return y + alturaNota + 10;
  }

  criarBotaoSeguir(y) {
    const rotulo = this.infos.faseId < ULTIMO_DIA ? "Próximo dia" : "Continuar";
    const x = Math.floor((LARGURA - LARGURA_BOTAO) / 2);

    const botao = criarBotao(this, x, y, rotulo, () => this.seguir(), {
      largura: LARGURA_BOTAO,
      altura: ALTURA_BOTAO,
    });
    this.janela.add([botao.fundo, botao.texto]);

    return y + ALTURA_BOTAO;
  }

  seguir() {
    if (this.saindo) return;
    this.saindo = true;

    const fimDoDia = montarFimDoDia(this.infos.faseId, this.fundo);
    sairComFade(this, () => {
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
