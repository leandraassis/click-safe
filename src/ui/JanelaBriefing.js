import criarJanela, { MARGEM, TOPO_CONTEUDO } from "./Janela.js";
import { COR, criarTexto } from "../config/tema.js";

const LARGURA = 560;
const LARGURA_TELA = 640;
const ALTURA_TELA = 360;
const PADDING_BOTAO_X = 8;
const ALTURA_BOTAO = 18;
const ESPACO = 2;
const ESPACO_PARAGRAFO = 8;

export function criarJanelaBriefing(scene, briefing, dominios, aoComecar) {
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

  if (dominios.length > 0) {
    escrever("Domínios oficiais da Vila:", COR.texto, ESPACO);

    const comoTexto = ({ organizacao, dominio }) => `${organizacao}: ${dominio}`;
    const colunaEsquerda = dominios.filter((_, i) => i % 2 === 0).map(comoTexto).join("\n");
    const colunaDireita = dominios.filter((_, i) => i % 2 === 1).map(comoTexto).join("\n");
    const xDireita = MARGEM + larguraTexto / 2;

    const esquerda = criarTexto(scene, MARGEM, yAtual, colunaEsquerda, COR.link);
    const direita = criarTexto(scene, xDireita, yAtual, colunaDireita, COR.link);
    conteudo.push(esquerda, direita);
    yAtual += Math.max(esquerda.height, direita.height) + ESPACO_PARAGRAFO;
  }

  escrever(briefing.assinatura, COR.texto, ESPACO_PARAGRAFO);

  const textoBotao = criarTexto(scene, 0, 0, "[ COMEÇAR O EXPEDIENTE ]", COR.textoClaro);
  const larguraBotao = textoBotao.width + PADDING_BOTAO_X * 2;
  const xBotao = Math.floor((LARGURA - larguraBotao) / 2);
  const botao = scene.add.rectangle(xBotao, yAtual, larguraBotao, ALTURA_BOTAO, COR.barraTitulo)
    .setOrigin(0)
    .setInteractive({ useHandCursor: true });
  textoBotao.setPosition(xBotao + PADDING_BOTAO_X, yAtual + 4);
  yAtual += ALTURA_BOTAO + MARGEM;

  const x = Math.floor((LARGURA_TELA - LARGURA) / 2);
  const y = Math.max(0, Math.floor((ALTURA_TELA - yAtual) / 2));

  const janela = criarJanela(scene, x, y, LARGURA, yAtual, `EMAIL: ${briefing.assunto}`, true);
  janela.add([...conteudo, botao, textoBotao]);

  botao.on("pointerover", () => textoBotao.setTint(COR.destaque));
  botao.on("pointerout", () => textoBotao.setTint(COR.textoClaro));
  botao.on("pointerdown", () => janela.destroy());

  janela.once("destroy", aoComecar);

  return janela;
}
