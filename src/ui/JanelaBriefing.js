import criarJanela from "./Janela.js";

const LARGURA = 300;
const MARGEM = 6;
const TOPO = 22;
const ESPACO = 4;
const ESPACO_PARAGRAFO = 8;

const COR_TEXTO = "#ffffff";
const COR_CABECALHO = "#c8c8d8";
const COR_DOMINIO = "#66ccff";

export function criarJanelaBriefing(scene, x, y, briefing, dominios, aoComecar) {
  const linhas = [
    { texto: `De: ${briefing.remetente}`, cor: COR_CABECALHO, espacoDepois: ESPACO },
    { texto: `Assunto: ${briefing.assunto}`, cor: COR_CABECALHO, espacoDepois: ESPACO_PARAGRAFO },
    ...briefing.paragrafos.map((paragrafo) => ({
      texto: paragrafo,
      cor: COR_TEXTO,
      espacoDepois: ESPACO_PARAGRAFO,
    })),

    ...(dominios.length > 0
      ? [
          { texto: "Domínios oficiais da Vila:", cor: COR_TEXTO, espacoDepois: ESPACO },
          {
            texto: dominios.map(({ organizacao, dominio }) => `${organizacao}: ${dominio}`).join("\n"),
            cor: COR_DOMINIO,
            espacoDepois: ESPACO_PARAGRAFO,
          },
        ]
      : []),
    { texto: briefing.assinatura, cor: COR_TEXTO, espacoDepois: ESPACO_PARAGRAFO },
  ];

  let yAtual = TOPO;
  const textos = linhas.map(({ texto, cor, espacoDepois }) => {
    const textoObj = scene.add.text(MARGEM, yAtual, texto, {
      fontSize: "9px",
      fontFamily: "monospace",
      color: cor,
      wordWrap: { width: LARGURA - MARGEM * 2 },
    });
    yAtual += textoObj.height + espacoDepois;
    return textoObj;
  });

  const botao = scene.add.text(LARGURA / 2, yAtual, "[ COMEÇAR O EXPEDIENTE ]", {
    fontSize: "11px",
    fontFamily: "monospace",
    color: COR_TEXTO,
    backgroundColor: "#0c0c2a",
    padding: { x: 8, y: 4 },
  })
    .setOrigin(0.5, 0)
    .setInteractive({ useHandCursor: true });
  yAtual += botao.height + MARGEM;

  const janela = criarJanela(scene, x, y, LARGURA, yAtual, `EMAIL: ${briefing.assunto}`, true);
  janela.add([...textos, botao]);

  botao.on("pointerover", () => botao.setColor("#ffff00"));
  botao.on("pointerout", () => botao.setColor(COR_TEXTO));
  botao.on("pointerdown", () => janela.destroy());

  janela.once("destroy", aoComecar);

  return janela;
}
