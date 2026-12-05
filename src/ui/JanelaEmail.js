import { COR, criarTexto } from "../config/tema.js";
import { MARGEM, TOPO_CONTEUDO, larguraDaJanela, ajustarAltura } from "./Janela.js";

const LARGURA_ROTULO = 58;
const ALTURA_LINHA = 14;
const ESPACO = 3;
const ESPACO_BLOCO = 8;
const PADDING_PAPEL = 4;
const DURACAO_RESULTADO = 600;

function criarCaixa(scene, x, y, largura, altura, corBorda, corRecheio) {
  const borda = scene.add.rectangle(x, y, largura, altura, corBorda).setOrigin(0);
  const recheio = scene.add.rectangle(x + 1, y + 1, largura - 2, altura - 2, corRecheio).setOrigin(0);
  return [borda, recheio];
}

export function popularJanelaEmail(scene, janela, caso, selecaoManager) {
  const larguraTexto = larguraDaJanela(janela) - MARGEM * 2;
  let y = TOPO_CONTEUDO;

  const xNota = MARGEM + PADDING_PAPEL;
  const quemEncaminhou = criarTexto(scene, xNota, y + PADDING_PAPEL, `Encaminhado por ${caso.encaminhadoPor}:`, COR.textoFraco);
  const textoNota = criarTexto(scene, xNota, quemEncaminhou.y + quemEncaminhou.height, caso.notaMorador, COR.texto, {
    larguraMaxima: larguraTexto - PADDING_PAPEL * 2,
  });
  const alturaPapel = quemEncaminhou.height + textoNota.height + PADDING_PAPEL * 2;
  const papel = criarCaixa(scene, MARGEM, y - 2, larguraTexto, alturaPapel, COR.bordaNota, COR.papelNota);
  janela.add([...papel, quemEncaminhou, textoNota]);
  y += alturaPapel + ESPACO_BLOCO;

  const elementos = [
    { rotulo: "De:", valor: caso.remetente, id: "remetente", cor: COR.texto },
    { rotulo: "Assunto:", valor: caso.assunto, id: "assunto", cor: COR.texto, separadorDepois: true },
    ...(caso.link ? [{ rotulo: "Link:", valor: caso.link, id: "link", cor: COR.link }] : []),
    { rotulo: null, valor: caso.corpo, id: "corpo", cor: COR.texto },
    ...(caso.anexo ? [{ rotulo: "Anexo:", valor: caso.anexo, id: "anexo", cor: COR.link }] : []),
  ];

  const porId = {};
  const timers = [];

  elementos.forEach(({ rotulo, valor, id, cor, separadorDepois }) => {
    const xValor = rotulo ? MARGEM + LARGURA_ROTULO : MARGEM;
    if (rotulo) janela.add(criarTexto(scene, MARGEM, y, rotulo, COR.textoFraco));

    const textoObj = criarTexto(scene, xValor, y, valor, cor, { larguraMaxima: larguraTexto - (xValor - MARGEM) })
      .setInteractive();
    textoObj.setData("elementoId", id);
    textoObj.on("pointerdown", () => selecaoManager.selecionarElemento(id));

    const realce = scene.add.rectangle(xValor - 2, y - 2, textoObj.width + 4, textoObj.height + 2, COR.destaque)
      .setOrigin(0)
      .setVisible(false);

    janela.add([realce, textoObj]);
    porId[id] = { textoObj, realce };
    y += textoObj.height + ESPACO;

    if (separadorDepois) {
      y += ESPACO;
      janela.add(scene.add.rectangle(MARGEM - 3, y, larguraTexto + 6, 1, COR.moldura).setOrigin(0));
      y += ESPACO_BLOCO;
    }
  });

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

  const mostrarRealce = (id, cor) => {
    if (porId[id]) porId[id].realce.setFillStyle(cor).setVisible(true);
  };
  const esconderRealce = (id) => {
    if (porId[id]) porId[id].realce.setVisible(false);
  };

  const aoSelecionarElemento = (id) => mostrarRealce(id, COR.destaque);
  const aoDesmarcarElemento = (id) => esconderRealce(id);

  const aoReceberResultado = ({ acerto, elementoId }) => {
    if (!porId[elementoId]) return;
    mostrarRealce(elementoId, acerto ? COR.seguroClaro : COR.perigo);
    timers.push(scene.time.delayedCall(DURACAO_RESULTADO, () => esconderRealce(elementoId)));
  };

  selecaoManager.on("elemento-selecionado", aoSelecionarElemento);
  selecaoManager.on("elemento-desmarcado", aoDesmarcarElemento);
  selecaoManager.on("resultado", aoReceberResultado);

  janela.once("destroy", () => {
    selecaoManager.off("elemento-selecionado", aoSelecionarElemento);
    selecaoManager.off("elemento-desmarcado", aoDesmarcarElemento);
    selecaoManager.off("resultado", aoReceberResultado);
    timers.forEach((timer) => timer.remove());
  });
}
