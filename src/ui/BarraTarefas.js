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

  const atualizarGanhos = (valor) => {
    textoGanhos.setText(`Ganhos: ${formatarValor(valor)}`);
  };

  const atualizarHorario = (horario) => {
    textoHorario.setText(horario);
    textoHorario.setX(bandejaDia.direita - textoHorario.width);
  };

  const mostrarEncerrar = (aoClicar) => {
    const yEncerrar = Y_BARRA + (ALTURA_BARRA - ALTURA_ENCERRAR) / 2;
    const botao = criarBotao(scene, (LARGURA_TELA - LARGURA_ENCERRAR) / 2, yEncerrar, "Encerrar expediente", () => {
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
  objetos.forEach((objeto) => objeto.setDepth(PROFUNDIDADE_BARRA));

  return { atualizarGanhos, atualizarHorario, mostrarEncerrar };
}
