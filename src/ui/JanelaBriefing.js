import criarJanela, { MARGEM, TOPO_CONTEUDO } from "./Janela.js";
import { COR, criarTexto } from "../config/tema.js";
import { criarBotao } from "./Botao.js";

const LARGURA = 440;
const LARGURA_TELA = 640;
const ALTURA_TELA = 360;
const LARGURA_BOTAO = 180;
const ALTURA_BOTAO = 20;
const ESPACO_PARAGRAFO = 8;

export function criarJanelaBriefing(scene, briefing, aoComecar) {
  const larguraTexto = LARGURA - MARGEM * 2;
  const conteudo = [];
  let yAtual = TOPO_CONTEUDO;

  const escrever = (texto, cor, espacoDepois) => {
    const textoObj = criarTexto(scene, MARGEM, yAtual, texto, cor, { larguraMaxima: larguraTexto });
    conteudo.push(textoObj);
    yAtual += textoObj.height + espacoDepois;
  };

  escrever(`De: ${briefing.remetente}`, COR.textoFraco, ESPACO_PARAGRAFO);
  briefing.paragrafos.forEach((paragrafo) => escrever(paragrafo, COR.texto, ESPACO_PARAGRAFO));
  escrever(briefing.assinatura, COR.texto, ESPACO_PARAGRAFO);

  const xBotao = Math.floor((LARGURA - LARGURA_BOTAO) / 2);
  const botao = criarBotao(scene, xBotao, yAtual, "Começar o expediente", () => janela.destroy(), {
    largura: LARGURA_BOTAO,
    altura: ALTURA_BOTAO,
  });
  yAtual += ALTURA_BOTAO + MARGEM;

  const x = Math.floor((LARGURA_TELA - LARGURA) / 2);
  const y = Math.max(0, Math.floor((ALTURA_TELA - yAtual) / 2));

  const janela = criarJanela(scene, x, y, LARGURA, yAtual, `EMAIL: ${briefing.assunto}`, true);
  janela.add([...conteudo, botao.fundo, botao.texto]);

  janela.once("destroy", aoComecar);

  return janela;
}
