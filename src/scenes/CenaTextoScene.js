import Phaser from "phaser";
import { criarBotao } from "../ui/Botao.js";
import { COR, FONTE, criarTexto } from "../config/tema.js";
import { entrarComFade, sairComFade } from "../ui/Efeitos.js";

const ESQUERDA = 80;
const LARGURA_TEXTO = 480;
const TOPO = 32;
const TOPO_COM_IMAGEM = 16;
const ESPACO_TITULO = 14;
const ESPACO_PARAGRAFO = 9;
const ESPACO_LINHAS = 2;

const LARGURA_BOTAO = 140;
const ALTURA_BOTAO = 20;
const Y_BOTAO = 320;

export class CenaTextoScene extends Phaser.Scene {
  constructor() {
    super("CenaTextoScene");
  }

  init({ telas, proximaCena, dadosProximaCena }) {
    this.telas = telas;
    this.proximaCena = proximaCena;
    this.dadosProximaCena = dadosProximaCena;
    this.indice = 0;
  }

  create() {
    this.add.rectangle(0, 0, 640, 360, COR.fundoEscuro).setOrigin(0);

    this.conteudo = this.add.container(0, 0);

    this.criarBotaoContinuar();
    this.mostrarTela();
    entrarComFade(this);
  }

  mostrarTela() {
    this.conteudo.removeAll(true);

    const tela = this.telas[this.indice];
    let y = tela.imagem ? TOPO_COM_IMAGEM : TOPO;

    const titulo = criarTexto(this, 0, 0, tela.titulo, COR.textoClaro, { tamanho: FONTE.grande });
    this.conteudo.add(titulo);

    if (tela.imagem) {
      const imagem = this.add.image(0, y, tela.imagem).setOrigin(0);
      imagem.x = Math.floor((640 - imagem.width) / 2);
      this.conteudo.add(imagem);
      y += imagem.height + ESPACO_TITULO;
    }

    titulo.setPosition(Math.floor((640 - titulo.width) / 2), y);
    y += titulo.height + ESPACO_TITULO;

    tela.paragrafos.forEach((paragrafo) => {
      const texto = criarTexto(this, ESQUERDA, y, paragrafo, COR.textoClaro, { larguraMaxima: LARGURA_TEXTO })
        .setLineSpacing(ESPACO_LINHAS);
      this.conteudo.add(texto);
      y += texto.height + ESPACO_PARAGRAFO;
    });
  }

  criarBotaoContinuar() {
    const x = Math.floor((640 - LARGURA_BOTAO) / 2);
    criarBotao(this, x, Y_BOTAO, "Continuar", () => this.avancar(), {
      largura: LARGURA_BOTAO,
      altura: ALTURA_BOTAO,
    });
  }

  avancar() {
    this.indice++;

    if (this.indice < this.telas.length) {
      this.mostrarTela();
      return;
    }

    sairComFade(this, () => this.scene.start(this.proximaCena, this.dadosProximaCena));
  }
}
