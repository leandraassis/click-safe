import {
  cenasEmCasa,
  finalFundoAlcancado,
  finalFundoNaoAlcancado,
  telasFinaisComuns,
} from "../data/historia.js";
import { ULTIMO_DIA } from "../data/dias.js";
import { META_FUNDO_CIRURGIA } from "./FilaCasos.js";

export function montarFimDoDia(dia, fundo) {
  const cenaEmCasa = cenasEmCasa[dia] ?? [];

  if (dia < ULTIMO_DIA) {
    return {
      telas: cenaEmCasa,
      proximaCena: "MainScene",
      dadosProximaCena: { dia: dia + 1, fundo },
    };
  }

  const final = fundo >= META_FUNDO_CIRURGIA ? finalFundoAlcancado : finalFundoNaoAlcancado;

  return {
    telas: [...cenaEmCasa, final, ...telasFinaisComuns],
    proximaCena: "InicioScene",
  };
}
