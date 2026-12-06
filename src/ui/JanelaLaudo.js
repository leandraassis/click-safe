import criarJanela, { MARGEM, TOPO_CONTEUDO, ajustarAltura } from "./Janela.js";
import { formatarValor } from "./formatarValor.js";
import { COR, criarTexto } from "../config/tema.js";

const LARGURA = 560;
const ESPACO = 6;

function descreverOrigem(caso) {
  if (caso.assunto) return `Assunto: ${caso.assunto}`;
  const tipo = caso.canal === "sms" ? "SMS" : "Mensagem";
  return `${tipo} de ${caso.remetente}`;
}

function montarLinhas(caso, resultado, sinais) {
  const veredito = resultado.correta ? "ACERTOU" : "ERROU";
  const oQueEra = resultado.ehPhishing ? "era golpe" : "era legítimo";
  const destino = resultado.decisao === "lixeira" ? "foi para a lixeira" : "foi enviado";

  const linhas = [
    { texto: descreverOrigem(caso), cor: COR.textoFraco },
    {
      texto: `${veredito}: ${oQueEra} e ${destino}.`,
      cor: resultado.correta ? COR.seguro : COR.perigo,
    },
  ];

  if (sinais.length > 0) {
    linhas.push({
      texto: `Sinais provados: ${resultado.sinaisEncontrados} de ${resultado.totalSinais}`,
      cor: COR.texto,
    });

    sinais.forEach((sinal) => {
      linhas.push({
        texto: `${sinal.provado ? "[x]" : "[ ]"} ${sinal.explicacao}`,
        cor: sinal.provado ? COR.seguro : COR.textoFraco,
      });
    });
  }

  if (caso.explicacaoGeral) {
    const rotulo = caso.ehPhishing ? "Explicação geral" : "Por que é legítimo";
    linhas.push({ texto: `${rotulo}: ${caso.explicacaoGeral}`, cor: COR.texto });
  }

  if (!resultado.correta) {
    linhas.push({ texto: `Consequência: ${caso.consequencia}`, cor: COR.perigo });
  }

  linhas.push({ texto: `Valor do caso: ${formatarValor(resultado.valor)}`, cor: COR.texto });

  if (resultado.descontoRelevado > 0) {
    linhas.push({
      texto: `Desconto relevado (período de experiência): R$ ${resultado.descontoRelevado}`,
      cor: COR.textoFraco,
    });
  }

  return linhas;
}

export function criarJanelaLaudo(scene, x, y, caso, resultado, sinais) {
  const janela = criarJanela(scene, x, y, LARGURA, 100, `LAUDO: ${caso.encaminhadoPor}`, true);
  let yAtual = TOPO_CONTEUDO;

  montarLinhas(caso, resultado, sinais).forEach(({ texto, cor }) => {
    const textoObj = criarTexto(scene, MARGEM, yAtual, texto, cor, { larguraMaxima: LARGURA - MARGEM * 2 });
    janela.add(textoObj);
    yAtual += textoObj.height + ESPACO;
  });

  ajustarAltura(janela, yAtual + MARGEM - ESPACO);
  
  return janela;
}
