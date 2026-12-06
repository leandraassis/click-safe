import { COR, criarTexto } from "../config/tema.js";
import { MARGEM, TOPO_CONTEUDO, larguraDaJanela, ajustarAltura } from "./Janela.js";
import { criarCaixa, criarNotaDoMorador, criarTrechoClicavel, ligarRealces } from "./TrechosDoCaso.js";

const ESPACO = 3;
const ESPACO_BLOCO = 8;
const BORDA_APARELHO = 5;
const PADDING_TELA = 5;
const PADDING_BALAO = 4;
const LADO_FOTO = 24;
const ESPACO_FOTO = 5;

const PROPORCAO_BALAO = 0.88;

const NOME_DO_CANAL = { sms: "SMS", conversa: "Conversa" };

export function popularJanelaCelular(scene, janela, caso, selecaoManager) {
  const larguraTexto = larguraDaJanela(janela) - MARGEM * 2;
  let y = TOPO_CONTEUDO;

  y += criarNotaDoMorador(scene, janela, caso, y, larguraTexto) + ESPACO_BLOCO;

  const yAparelho = y;
  const aparelho = criarCaixa(scene, MARGEM, yAparelho, larguraTexto, 2, COR.borda, COR.fundoMedio);
  const xTela = MARGEM + BORDA_APARELHO;
  const larguraTela = larguraTexto - BORDA_APARELHO * 2;
  const yTela = yAparelho + BORDA_APARELHO;
  const tela = scene.add.rectangle(xTela, yTela, larguraTela, 2, COR.moldura).setOrigin(0);
  const topo = scene.add.rectangle(xTela, yTela, larguraTela, 2, COR.corpoJanela).setOrigin(0);
  janela.add([...aparelho, tela, topo]);

  const xConteudo = xTela + PADDING_TELA;
  const larguraConteudo = larguraTela - PADDING_TELA * 2;
  const porId = {};
  y = yTela + PADDING_TELA;

  const nomeCanal = criarTexto(scene, 0, y, NOME_DO_CANAL[caso.canal], COR.textoFraco);
  nomeCanal.x = xConteudo + larguraConteudo - nomeCanal.width;
  janela.add(nomeCanal);

  let xRemetente = xConteudo;
  if (caso.canal === "conversa") {
    if (caso.foto) {
      janela.add(scene.add.image(xConteudo, y, `foto-${caso.foto}`).setOrigin(0));
    } else {
      const nome = caso.perfil ?? caso.remetente;
      const inicial = nome.replace("~", "").charAt(0).toUpperCase();
      const foto = scene.add.rectangle(xConteudo, y, LADO_FOTO, LADO_FOTO, COR.fundoAzul).setOrigin(0);
      const letra = criarTexto(scene, 0, 0, inicial, COR.textoClaro);
      letra.setPosition(
        xConteudo + Math.floor((LADO_FOTO - letra.width) / 2),
        y + Math.floor((LADO_FOTO - letra.height) / 2) + 1
      );
      janela.add([foto, letra]);
    }
    xRemetente += LADO_FOTO + ESPACO_FOTO;
  }

  const larguraRemetente = nomeCanal.x - xRemetente - ESPACO_FOTO;
  porId.remetente = criarTrechoClicavel(
    scene, janela, xRemetente, y, caso.remetente, "remetente", COR.texto, larguraRemetente, selecaoManager
  );
  let yTopo = y + porId.remetente.textoObj.height;

  if (caso.perfil) {
    const perfil = criarTexto(scene, xRemetente, yTopo, caso.perfil, COR.textoFraco);
    janela.add(perfil);
    yTopo += perfil.height;
  }

  y = Math.max(yTopo, caso.canal === "conversa" ? y + LADO_FOTO : 0) + PADDING_TELA;
  topo.setSize(larguraTela, y - yTela);
  y += PADDING_TELA;

  if (!caso.contatoSalvo) {
    const aviso = criarTexto(scene, xConteudo, y, "Este número não está nos seus contatos.", COR.texto, {
      larguraMaxima: larguraConteudo,
    });
    janela.add(aviso);
    y += aviso.height + ESPACO_BLOCO;
  }

  const larguraBalao = Math.floor(larguraConteudo * PROPORCAO_BALAO);
  const larguraNoBalao = larguraBalao - PADDING_BALAO * 2;
  const yBalao = y;
  const balao = criarCaixa(scene, xConteudo, yBalao, larguraBalao, 2, COR.textoFraco, COR.corpoJanela);
  janela.add(balao);

  y += PADDING_BALAO;
  const xNoBalao = xConteudo + PADDING_BALAO;
  porId.corpo = criarTrechoClicavel(
    scene, janela, xNoBalao, y, caso.corpo, "corpo", COR.texto, larguraNoBalao, selecaoManager
  );
  y += porId.corpo.textoObj.height;

  if (caso.link) {
    y += ESPACO;
    porId.link = criarTrechoClicavel(
      scene, janela, xNoBalao, y, caso.link, "link", COR.link, larguraNoBalao, selecaoManager
    );
    y += porId.link.textoObj.height;
  }

  y += PADDING_BALAO;
  balao[0].setSize(larguraBalao, y - yBalao);
  balao[1].setSize(larguraBalao - 2, y - yBalao - 2);

  y += PADDING_TELA;
  tela.setSize(larguraTela, y - yTela);
  y += BORDA_APARELHO;
  aparelho[0].setSize(larguraTexto, y - yAparelho);
  aparelho[1].setSize(larguraTexto - 2, y - yAparelho - 2);

  ajustarAltura(janela, y + ESPACO_BLOCO);

  ligarRealces(scene, janela, porId, selecaoManager);
}
