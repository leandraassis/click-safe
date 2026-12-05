import { COR, criarTexto } from "../config/tema.js";
import { formatarValor } from "./formatarValor.js";

const LARGURA_TELA = 640;
const Y_BARRA = 340;
const ALTURA_BARRA = 20;
const MARGEM = 3;
const ALTURA_ELEMENTO = 16;
const PADDING_TEXTO = 8;

const LARGURA_GANHOS = 120;
const LARGURA_DIA = 104;
const TOPO_TEXTO = 3;

// Medidas dos cortes (nine-slice) de cada sprite
const CORTE_BARRA = { esquerda: 2, direita: 2 };
const CORTE_BOTAO = 3;
const CORTE_BANDEJA = 2;

export function criarBarraTarefas(scene, dia, ganhosIniciais, horarioInicial) {
  scene.add.nineslice(0, Y_BARRA, "barra-tarefas", undefined, LARGURA_TELA, ALTURA_BARRA,
    CORTE_BARRA.esquerda, CORTE_BARRA.direita, 0, 0).setOrigin(0);

  const yElemento = Y_BARRA + (ALTURA_BARRA - ALTURA_ELEMENTO) / 2;

  const textoCentral = criarTexto(scene, 0, 0, "Central", COR.texto);
  const larguraBotao = textoCentral.width + PADDING_TEXTO * 2;
  const botao = scene.add.nineslice(MARGEM, yElemento, "botao", undefined, larguraBotao, ALTURA_ELEMENTO,
    CORTE_BOTAO, CORTE_BOTAO, CORTE_BOTAO, CORTE_BOTAO).setOrigin(0);
  textoCentral.setPosition(MARGEM + PADDING_TEXTO, yElemento + TOPO_TEXTO);
  textoCentral.setDepth(botao.depth + 1);

  const criarBandeja = (x, largura) => {
    scene.add.nineslice(x, yElemento, "bandeja", undefined, largura, ALTURA_ELEMENTO,
      CORTE_BANDEJA, CORTE_BANDEJA, CORTE_BANDEJA, CORTE_BANDEJA).setOrigin(0);
    return { esquerda: x + PADDING_TEXTO, direita: x + largura - PADDING_TEXTO };
  };
  const yTexto = yElemento + TOPO_TEXTO;

  const xDia = LARGURA_TELA - MARGEM - LARGURA_DIA;
  const bandejaDia = criarBandeja(xDia, LARGURA_DIA);
  criarTexto(scene, bandejaDia.esquerda, yTexto, `Dia ${dia}`, COR.textoSuave);
  const textoHorario = criarTexto(scene, 0, yTexto, "", COR.textoClaro);

  const bandejaGanhos = criarBandeja(xDia - MARGEM - LARGURA_GANHOS, LARGURA_GANHOS);
  const textoGanhos = criarTexto(scene, bandejaGanhos.esquerda, yTexto, "", COR.destaque);

  const atualizarGanhos = (valor) => {
    textoGanhos.setText(`Ganhos: ${formatarValor(valor)}`);
  };

  const atualizarHorario = (horario) => {
    textoHorario.setText(horario);
    textoHorario.setX(bandejaDia.direita - textoHorario.width);
  };
  atualizarGanhos(ganhosIniciais);
  atualizarHorario(horarioInicial);

  return { atualizarGanhos, atualizarHorario };
}
