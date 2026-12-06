import { casosFase1 } from "./casos/casosFase1.js";
import { casosFase2 } from "./casos/casosFase2.js";
import { casosFase3 } from "./casos/casosFase3.js";
import { casosFase4 } from "./casos/casosFase4.js";
import { briefingFase1, briefingFase2, briefingFase3, briefingFase4 } from "./briefings.js";

export const dias = {
  1: { casos: casosFase1, briefing: briefingFase1 },
  2: { casos: casosFase2, briefing: briefingFase2, multiplicador: 2 },
  3: { casos: casosFase3, briefing: briefingFase3, multiplicador: 2 },
  4: { casos: casosFase4, briefing: briefingFase4, multiplicador: 2, celular: true },
};

export const ULTIMO_DIA = Object.keys(dias).length;
