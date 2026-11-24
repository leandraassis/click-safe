import { casosFase1 } from "./casos/casosFase1.js";
import { briefingFase1 } from "./briefings.js";

export const dias = {
  1: { casos: casosFase1, briefing: briefingFase1 },
};

export const ULTIMO_DIA = Object.keys(dias).length;
