import { COR, criarTexto } from "../config/tema.js";
import { MARGEM } from "./Janela.js";

const PADDING_PAPEL = 4;
const DURACAO_RESULTADO = 600;

export function criarCaixa(scene, x, y, largura, altura, corBorda, corRecheio) {
  const borda = scene.add.rectangle(x, y, largura, altura, corBorda).setOrigin(0);
  const recheio = scene.add.rectangle(x + 1, y + 1, largura - 2, altura - 2, corRecheio).setOrigin(0);
  return [borda, recheio];
}

export function criarNotaDoMorador(scene, janela, caso, y, larguraTexto) {
  const xNota = MARGEM + PADDING_PAPEL;
  const quemEncaminhou = criarTexto(scene, xNota, y + PADDING_PAPEL, `Encaminhado por ${caso.encaminhadoPor}:`, COR.textoFraco);
  const textoNota = criarTexto(scene, xNota, quemEncaminhou.y + quemEncaminhou.height, caso.notaMorador, COR.texto, {
    larguraMaxima: larguraTexto - PADDING_PAPEL * 2,
  });
  const alturaPapel = quemEncaminhou.height + textoNota.height + PADDING_PAPEL * 2;
  const papel = criarCaixa(scene, MARGEM, y - 2, larguraTexto, alturaPapel, COR.bordaNota, COR.papelNota);
  janela.add([...papel, quemEncaminhou, textoNota]);
  return alturaPapel;
}

export function criarTrechoClicavel(scene, janela, x, y, valor, id, cor, larguraMaxima, selecaoManager) {
  const textoObj = criarTexto(scene, x, y, valor, cor, { larguraMaxima }).setInteractive();
  textoObj.setData("elementoId", id);
  textoObj.on("pointerdown", () => selecaoManager.selecionarElemento(id));

  const realce = scene.add.rectangle(x - 2, y - 2, textoObj.width + 4, textoObj.height + 2, COR.destaque)
    .setOrigin(0)
    .setVisible(false);

  janela.add([realce, textoObj]);
  return { textoObj, realce };
}

export function ligarRealces(scene, janela, porId, selecaoManager) {
  const timers = [];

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
