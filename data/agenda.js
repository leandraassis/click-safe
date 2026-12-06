export const AGENDA_DESDE_O_DIA = 3;

export const contatos = [
  { nome: "Chefia da Central", servico: "avisos da Central", email: "chefia@vilaconexa.gov.br" },
  { nome: "Prefeitura", servico: "eventos e inscrições", email: "eventos@vilaconexa.gov.br" },
  { nome: "Posto de Saúde da Vila", servico: "consultas e exames", email: "saude@vilaconexa.gov.br" },
  { nome: "Delegacia da Vila", servico: "boletins de ocorrência", email: "delegacia@vilaconexa.gov.br" },
  { nome: "Energiza Vila", servico: "contas de luz", email: "faturas@energizavila.com.br" },
  { nome: "Banco Essebanco", servico: "conta e cartão", email: "qualquer endereço @essebanco.com.br", sms: "29290" },
  { nome: "TrampoLivre", servico: "trabalhos de freelancers", email: "qualquer endereço @trampolivre.com.br" },
  { nome: "PixelPlay", servico: "jogos e compras", email: "qualquer endereço @pixelplay.com" },
  { nome: "Sonora", servico: "músicas e assinatura", email: "qualquer endereço @sonora.com.br" },
  {
    nome: "Entrega Já",
    servico: "entregas de compras",
    email: "qualquer endereço @entregaja.com.br",
    sms: "27100",
    desdeODia: 4,
  },
];

export function contatosDoDia(dia, celular) {
  const doDia = contatos.filter((contato) => (contato.desdeODia ?? AGENDA_DESDE_O_DIA) <= dia);
  if (!celular) return doDia.map(({ nome, servico, email }) => ({ nome, servico, contato: email }));
  return doDia
    .filter((contato) => contato.sms)
    .map(({ nome, servico, sms }) => ({ nome, servico, contato: `SMS: ${sms}` }));
}

export function tituloDaAgenda(celular) {
  return celular ? "AGENDA: NÚMEROS DE SMS" : "AGENDA DE CONTATOS DA VILA";
}

export const rodapeAgenda =
  "Na dúvida, confirme pelo app oficial ou no balcão da prefeitura. Nunca pelo contato que veio na mensagem.";
