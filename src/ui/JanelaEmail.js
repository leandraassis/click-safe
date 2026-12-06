import { COR, criarTexto } from "../config/tema.js";
import { MARGEM, TOPO_CONTEUDO, larguraDaJanela, ajustarAltura } from "./Janela.js";
import { criarCaixa, criarNotaDoMorador, criarTrechoClicavel, ligarRealces } from "./TrechosDoCaso.js";

const LARGURA_ROTULO = 58;
const ALTURA_LINHA = 14;
const ESPACO = 3;
const ESPACO_BLOCO = 8;
const PADDING_PAPEL = 4;

export function popularJanelaEmail(scene, janela, caso, selecaoManager) {
  const larguraTexto = larguraDaJanela(janela) - MARGEM * 2;
  let y = TOPO_CONTEUDO;

  y += criarNotaDoMorador(scene, janela, caso, y, larguraTexto) + ESPACO_BLOCO;

  const elementos = [
    { rotulo: "De:", valor: caso.remetente, id: "remetente", cor: COR.texto },
    { rotulo: "Assunto:", valor: caso.assunto, id: "assunto", cor: COR.texto, separadorDepois: true },
    ...(caso.link ? [{ rotulo: "Link:", valor: caso.link, id: "link", cor: COR.link }] : []),
    { rotulo: null, valor: caso.corpo, id: "corpo", cor: COR.texto },
    ...(caso.anexo ? [{ rotulo: "Anexo:", valor: caso.anexo, id: "anexo", cor: COR.link }] : []),
  ];

  const porId = {};

  elementos.forEach(({ rotulo, valor, id, cor, separadorDepois }) => {
    const xValor = rotulo ? MARGEM + LARGURA_ROTULO : MARGEM;
    if (rotulo) janela.add(criarTexto(scene, MARGEM, y, rotulo, COR.textoFraco));

    const larguraValor = larguraTexto - (xValor - MARGEM);
    porId[id] = criarTrechoClicavel(scene, janela, xValor, y, valor, id, cor, larguraValor, selecaoManager);
    y += porId[id].textoObj.height + ESPACO;

    if (separadorDepois) {
      y += ESPACO;
      janela.add(scene.add.rectangle(MARGEM - 3, y, larguraTexto + 6, 1, COR.moldura).setOrigin(0));
      y += ESPACO_BLOCO;
    }
  });

  const xNota = MARGEM + PADDING_PAPEL;
  const temInspecao = Boolean(caso.linkReal || caso.anexoReal);
  const yInspecao = y + ESPACO_BLOCO - ESPACO;
  const inspecao = criarTexto(scene, xNota, yInspecao + PADDING_PAPEL, "", COR.texto, {
    larguraMaxima: larguraTexto - PADDING_PAPEL * 2,
  }).setVisible(false);
  const papelInspecao = criarCaixa(scene, MARGEM, yInspecao + 2, larguraTexto, 2, COR.bordaNota, COR.papelNota);
  papelInspecao.forEach((parte) => parte.setVisible(false));
  janela.add([...papelInspecao, inspecao]);

  const inspecionar = (id, rotulo, valorReal) => {
    if (!valorReal || !porId[id]) return;
    porId[id].textoObj.on("pointerover", () => {
      inspecao.setText(`${rotulo}: ${valorReal}`).setVisible(true);
      const altura = inspecao.height + PADDING_PAPEL * 2 - 2;
      papelInspecao[0].setSize(larguraTexto, altura);
      papelInspecao[1].setSize(larguraTexto - 2, altura - 2);
      papelInspecao.forEach((parte) => parte.setVisible(true));
    });
    porId[id].textoObj.on("pointerout", () => {
      inspecao.setVisible(false);
      papelInspecao.forEach((parte) => parte.setVisible(false));
    });
  };

  inspecionar("link", "Destino real", caso.linkReal);
  inspecionar("anexo", "Nome completo", caso.anexoReal);

  if (temInspecao) y = yInspecao + ALTURA_LINHA * 2 + PADDING_PAPEL * 2;
  ajustarAltura(janela, y + ESPACO_BLOCO);

  ligarRealces(scene, janela, porId, selecaoManager);
}
