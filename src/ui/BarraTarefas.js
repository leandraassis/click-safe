import { COR, criarTexto } from "../config/tema.js";
import { formatarValor } from "./formatarValor.js";
import { criarBotao } from "./Botao.js";

const LARGURA_TELA = 640;
const Y_BARRA = 340;
const ALTURA_BARRA = 20;
const MARGEM = 3;
const ALTURA_ELEMENTO = 16;
const PADDING_TEXTO = 8;

const LARGURA_GANHOS = 120;
const LARGURA_ENCERRAR = 152;
const ALTURA_ENCERRAR = 18;
const LARGURA_DIA = 104;
const TOPO_TEXTO = 3;
const LARGURA_AVISO = 124;
const DURACAO_AVISO = 2000;
const DURACAO_CONTAGEM = 600;
const DURACAO_PULSO = 600;

// Medidas dos cortes (nine-slice) de cada sprite
const CORTE_BARRA = { esquerda: 2, direita: 2 };
const CORTE_BANDEJA = 2;

const PROFUNDIDADE_BARRA = 10;

export function criarBarraTarefas(scene, dia, ganhosIniciais, horarioInicial, aoAbrirCentral) {
  const objetos = [];
  const naBarra = (...novos) => {
    objetos.push(...novos);
    return novos[0];
  };

  naBarra(scene.add.nineslice(0, Y_BARRA, "barra-tarefas", undefined, LARGURA_TELA, ALTURA_BARRA,
    CORTE_BARRA.esquerda, CORTE_BARRA.direita, 0, 0).setOrigin(0));

  const yElemento = Y_BARRA + (ALTURA_BARRA - ALTURA_ELEMENTO) / 2;

  const botaoCentral = criarBotao(scene, MARGEM, yElemento, "Central", aoAbrirCentral, { altura: ALTURA_ELEMENTO });
  naBarra(botaoCentral.fundo, botaoCentral.texto);

  const criarBandeja = (x, largura) => {
    naBarra(scene.add.nineslice(x, yElemento, "bandeja", undefined, largura, ALTURA_ELEMENTO,
      CORTE_BANDEJA, CORTE_BANDEJA, CORTE_BANDEJA, CORTE_BANDEJA).setOrigin(0));
    return { esquerda: x + PADDING_TEXTO, direita: x + largura - PADDING_TEXTO };
  };
  const yTexto = yElemento + TOPO_TEXTO;

  const xDia = LARGURA_TELA - MARGEM - LARGURA_DIA;
  const bandejaDia = criarBandeja(xDia, LARGURA_DIA);
  naBarra(criarTexto(scene, bandejaDia.esquerda, yTexto, `Dia ${dia}`, COR.textoSuave));
  const textoHorario = naBarra(criarTexto(scene, 0, yTexto, "", COR.textoClaro));

  const bandejaGanhos = criarBandeja(xDia - MARGEM - LARGURA_GANHOS, LARGURA_GANHOS);
  const textoGanhos = naBarra(criarTexto(scene, bandejaGanhos.esquerda, yTexto, "", COR.destaque));

  const xAviso = (LARGURA_TELA - LARGURA_AVISO) / 2;
  const fundoAviso = naBarra(scene.add.nineslice(xAviso, yElemento, "bandeja", undefined, LARGURA_AVISO, ALTURA_ELEMENTO,
    CORTE_BANDEJA, CORTE_BANDEJA, CORTE_BANDEJA, CORTE_BANDEJA).setOrigin(0));
  const textoAviso = naBarra(criarTexto(scene, 0, yTexto, ""));
  let timerAviso = null;

  const esconderAviso = () => {
    timerAviso?.remove();
    timerAviso = null;
    fundoAviso.setVisible(false);
    textoAviso.setVisible(false);
  };

  const mostrarAviso = (texto, cor) => {
    textoAviso.setText(texto).setTint(cor);
    textoAviso.setX(Math.floor(xAviso + (LARGURA_AVISO - textoAviso.width) / 2));
    fundoAviso.setVisible(true);
    textoAviso.setVisible(true);
    timerAviso?.remove();
    timerAviso = scene.time.delayedCall(DURACAO_AVISO, esconderAviso);
  };

  let ganhosAtuais = 0;
  let contagem = null;

  const escreverGanhos = (valor) => {
    textoGanhos.setText(`Ganhos: ${formatarValor(valor)}`);
  };

  const atualizarGanhos = (valor) => {
    contagem?.remove();
    ganhosAtuais = valor;
    escreverGanhos(valor);
  };

  const contarGanhos = (valor) => {
    contagem?.remove();
    const inicio = ganhosAtuais;
    ganhosAtuais = valor;
    contagem = scene.tweens.addCounter({
      from: inicio,
      to: valor,
      duration: DURACAO_CONTAGEM,
      onUpdate: (tween) => escreverGanhos(Math.round(tween.getValue())),
      onComplete: () => escreverGanhos(valor),
    });
  };

  const atualizarHorario = (horario) => {
    textoHorario.setText(horario);
    textoHorario.setX(bandejaDia.direita - textoHorario.width);
  };

  const mostrarEncerrar = (aoClicar) => {
    esconderAviso();
    const xEncerrar = (LARGURA_TELA - LARGURA_ENCERRAR) / 2;
    const yEncerrar = Y_BARRA + (ALTURA_BARRA - ALTURA_ENCERRAR) / 2;
    const contorno = scene.add.rectangle(xEncerrar - 1, yEncerrar - 1, LARGURA_ENCERRAR + 2, ALTURA_ENCERRAR + 2, COR.destaque)
      .setOrigin(0)
      .setDepth(PROFUNDIDADE_BARRA)
      .setName("contorno-encerrar");
    const pulso = scene.tweens.add({
      targets: contorno,
      alpha: 0,
      duration: DURACAO_PULSO,
      ease: "Sine.easeInOut",
      yoyo: true,
      repeat: -1,
    });

    const botao = criarBotao(scene, xEncerrar, yEncerrar, "Encerrar expediente", () => {
      pulso.remove();
      contorno.destroy();
      botao.fundo.destroy();
      botao.texto.destroy();
      aoClicar();
    }, { largura: LARGURA_ENCERRAR, altura: ALTURA_ENCERRAR, ajusteTexto: -1 });
    botao.fundo.setDepth(PROFUNDIDADE_BARRA);
    botao.texto.setDepth(PROFUNDIDADE_BARRA);
    return botao;
  };

  atualizarGanhos(ganhosIniciais);
  atualizarHorario(horarioInicial);
  esconderAviso();
  objetos.forEach((objeto) => objeto.setDepth(PROFUNDIDADE_BARRA));

  return { atualizarGanhos, contarGanhos, atualizarHorario, mostrarEncerrar, mostrarAviso };
}
