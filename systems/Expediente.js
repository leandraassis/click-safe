const INICIO = 8 * 60;
const FIM = 17 * 60;
const ARREDONDAR = 5; // os minutos aparecem em múltiplos de 5

export function horarioDoExpediente(casosDecididos, totalCasos) {
  const minutos = INICIO + ((FIM - INICIO) * casosDecididos) / totalCasos;
  const arredondado = Math.round(minutos / ARREDONDAR) * ARREDONDAR;
  const horas = String(Math.floor(arredondado / 60)).padStart(2, "0");
  const resto = String(arredondado % 60).padStart(2, "0");
  return `${horas}:${resto}`;
}
