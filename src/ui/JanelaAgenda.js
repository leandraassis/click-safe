import { COR, criarTexto } from "../config/tema.js";
import { MARGEM, TOPO_CONTEUDO, larguraDaJanela, ajustarAltura } from "./Janela.js";

const ESPACO_CONTATO = 2;
const ESPACO_BLOCO = 8;
const PADDING_PAPEL = 4;

export function popularJanelaAgenda(scene, janela, contatos, rodape) {
  const larguraTexto = larguraDaJanela(janela) - MARGEM * 2;
  let y = TOPO_CONTEUDO;

  contatos.forEach(({ nome, servico, contato }) => {
    const descricao = criarTexto(scene, MARGEM, y, `${nome}: ${servico}`, COR.textoFraco, {
      larguraMaxima: larguraTexto,
    });
    const endereco = criarTexto(scene, MARGEM, y + descricao.height, contato, COR.texto);
    janela.add([descricao, endereco]);
    y += descricao.height + endereco.height + ESPACO_CONTATO;
  });

  y += ESPACO_BLOCO - ESPACO_CONTATO;
  const textoRodape = criarTexto(scene, MARGEM + PADDING_PAPEL, y + PADDING_PAPEL, rodape, COR.texto, {
    larguraMaxima: larguraTexto - PADDING_PAPEL * 2,
  });
  const alturaPapel = textoRodape.height + PADDING_PAPEL * 2;
  const bordaPapel = scene.add.rectangle(MARGEM, y - 2, larguraTexto, alturaPapel, COR.bordaNota).setOrigin(0);
  const papel = scene.add.rectangle(MARGEM + 1, y - 1, larguraTexto - 2, alturaPapel - 2, COR.papelNota).setOrigin(0);
  janela.add([bordaPapel, papel, textoRodape]);

  ajustarAltura(janela, y - 2 + alturaPapel + ESPACO_BLOCO);
}
