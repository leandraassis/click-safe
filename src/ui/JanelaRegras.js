import { COR, criarTexto } from "../config/tema.js";
import { MARGEM, TOPO_CONTEUDO, larguraDaJanela, ajustarAltura } from "./Janela.js";
import { tituloExemplosDominio, exemplosDominio } from "../../data/regras.js";

const LARGURA_NUMERO = 15;
const ESPACO = 2;
const ESPACO_REGRA = 6;
const ESPACO_BLOCO = 8;
const DURACAO_RESULTADO = 600;

export function popularJanelaRegras(scene, janela, regras, dominios, selecaoManager) {
  const larguraTexto = larguraDaJanela(janela) - MARGEM * 2;
  const porId = {};
  const timers = [];

  let y = TOPO_CONTEUDO;

  regras.forEach((regra, indice) => {
    const xTexto = MARGEM + LARGURA_NUMERO;
    const numero = criarTexto(scene, MARGEM, y, `${indice + 1}.`, COR.textoFraco);
    const regraText = criarTexto(scene, xTexto, y, regra.texto, COR.texto, {
      larguraMaxima: larguraTexto - LARGURA_NUMERO,
    }).setInteractive();

    regraText.setData("regraId", regra.id);
    regraText.on("pointerdown", () => selecaoManager.selecionarRegra(regra.id));

    const realce = scene.add.rectangle(xTexto - 2, y - 2, regraText.width + 4, regraText.height + 2, COR.destaque)
      .setOrigin(0)
      .setVisible(false);

    janela.add([numero, realce, regraText]);
    porId[regra.id] = { regraText, realce };
    y += regraText.height + ESPACO_REGRA;
  });

  if (dominios.length > 0) {
    y += ESPACO_BLOCO - ESPACO_REGRA;
    janela.add(scene.add.rectangle(MARGEM - 3, y, larguraTexto + 6, 1, COR.moldura).setOrigin(0));
    y += ESPACO_BLOCO;

    const tituloAnexo = criarTexto(scene, MARGEM, y, "Anexo: domínios oficiais", COR.textoFraco);
    janela.add(tituloAnexo);
    y += tituloAnexo.height + ESPACO;

    dominios.forEach(({ organizacao, dominio }) => {
      const dominioText = criarTexto(scene, MARGEM, y, `${organizacao}: ${dominio}`, COR.link, {
        larguraMaxima: larguraTexto,
      });
      janela.add(dominioText);
      y += dominioText.height + ESPACO;
    });

    y += ESPACO_BLOCO - ESPACO;
    const tituloExemplos = criarTexto(scene, MARGEM, y, tituloExemplosDominio, COR.textoFraco);
    janela.add(tituloExemplos);
    y += tituloExemplos.height + ESPACO;

    exemplosDominio.forEach(({ antes, dominio, depois }) => {
      let x = MARGEM;
      let altura = 0;
      [[antes, false], [dominio, true], [depois, false]].forEach(([texto, ehDominio]) => {
        if (!texto) return;
        const pedaco = criarTexto(scene, x, y, texto, ehDominio ? COR.texto : COR.textoFraco);
        if (ehDominio) {
          janela.add(scene.add.rectangle(x - 1, y - 1, pedaco.width + 2, pedaco.height, COR.papelNota).setOrigin(0));
        }
        janela.add(pedaco);
        x += pedaco.width;
        altura = pedaco.height;
      });
      y += altura + ESPACO;
    });
  }

  ajustarAltura(janela, y + ESPACO_BLOCO - ESPACO);

  const mostrarRealce = (id, cor) => {
    if (porId[id]) porId[id].realce.setFillStyle(cor).setVisible(true);
  };
  const esconderRealce = (id) => {
    if (porId[id]) porId[id].realce.setVisible(false);
  };

  const aoSelecionarRegra = (id) => mostrarRealce(id, COR.destaque);
  const aoDesmarcarRegra = (id) => esconderRealce(id);

  const aoReceberResultado = ({ acerto, regraId }) => {
    if (!porId[regraId]) return;
    mostrarRealce(regraId, acerto ? COR.seguroClaro : COR.perigo);
    timers.push(scene.time.delayedCall(DURACAO_RESULTADO, () => esconderRealce(regraId)));
  };

  selecaoManager.on("regra-selecionada", aoSelecionarRegra);
  selecaoManager.on("regra-desmarcada", aoDesmarcarRegra);
  selecaoManager.on("resultado", aoReceberResultado);

  janela.once("destroy", () => {
    selecaoManager.off("regra-selecionada", aoSelecionarRegra);
    selecaoManager.off("regra-desmarcada", aoDesmarcarRegra);
    selecaoManager.off("resultado", aoReceberResultado);
    timers.forEach((timer) => timer.remove());
  });
}
