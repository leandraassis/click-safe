import Phaser from "phaser";

export class SelecaoManager extends Phaser.Events.EventEmitter {
  constructor(caso = null) {
    super();
    this.definirCaso(caso);
  }

  definirCaso(caso) {
    this.caso = caso;
    this.regraSelecionada = null;
    this.elementoSelecionado = null;
    this.sinaisEncontrados = new Set();
    this.ligacoesErradas = new Set();
  }

  selecionarRegra(regraId) {
    if (!this.caso) return;
    if (this.regraSelecionada === regraId) return;

    if (this.regraSelecionada) {
      this.emit("regra-desmarcada", this.regraSelecionada);
    }

    this.regraSelecionada = regraId;
    this.emit("regra-selecionada", regraId);
    this.tentarChecar();
  }

  selecionarElemento(elementoId) {
    if (!this.caso) return;
    if (this.elementoSelecionado === elementoId) return;

    if (this.elementoSelecionado) {
      this.emit("elemento-desmarcado", this.elementoSelecionado);
    }

    this.elementoSelecionado = elementoId;
    this.emit("elemento-selecionado", elementoId);
    this.tentarChecar();
  }

  tentarChecar() {
    if (!this.regraSelecionada || !this.elementoSelecionado) return;

    const sinal = this.caso.sinaisPresentes.find(
      (s) =>
        s.regraId === this.regraSelecionada &&
        (s.elementoId === this.elementoSelecionado || s.tambemEm?.includes(this.elementoSelecionado))
    );
    const acerto = Boolean(sinal);

    const chave = acerto
      ? this.montarChave(sinal.regraId, sinal.elementoId)
      : this.montarChave(this.regraSelecionada, this.elementoSelecionado);
    const repetido = acerto && this.sinaisEncontrados.has(chave);
    if (acerto) this.sinaisEncontrados.add(chave);
    else this.ligacoesErradas.add(chave);

    this.emit("resultado", {
      acerto,
      repetido,
      regraId: this.regraSelecionada,
      elementoId: this.elementoSelecionado,
    });

    this.regraSelecionada = null;
    this.elementoSelecionado = null;
  }

  montarChave(regraId, elementoId) {
    return `${regraId}|${elementoId}`;
  }

  listarSinais() {
    return this.caso.sinaisPresentes.map((sinal) => ({
      ...sinal,
      provado: this.sinaisEncontrados.has(this.montarChave(sinal.regraId, sinal.elementoId)),
    }));
  }

  totalSinaisEncontrados() {
    return this.sinaisEncontrados.size;
  }

  totalLigacoesErradas() {
    return this.ligacoesErradas.size;
  }
}
