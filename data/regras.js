export const regras = [
  {
    id: "remetente-nao-oficial",
    texto: "O remetente não usa o domínio oficial da organização",
    desdeODia: 1,
  },
  {
    id: "link-nao-oficial",
    texto: "O link não leva ao site oficial ou esconde o endereço real",
    desdeODia: 1,
  },
  {
    id: "pressa-ameaca",
    texto: "Pressa ou ameaça para você agir sem pensar",
    desdeODia: 1,
  },
  {
    id: "pede-dados",
    texto: "Pede senha, código ou dados do cartão",
    desdeODia: 2,
  },
  {
    id: "anexo-perigoso",
    texto: "O anexo é um programa ou esconde o tipo do arquivo",
    desdeODia: 3,
  },
  {
    id: "numero-diferente",
    texto: "A mensagem vem de um número que não é o de sempre",
    desdeODia: 4,
  },
];

export const dominiosOficiais = [
  { organizacao: "Essebanco", dominio: "essebanco.com.br" },
  { organizacao: "Prefeitura", dominio: "vilaconexa.gov.br" },
  { organizacao: "PixelPlay", dominio: "pixelplay.com" },
  { organizacao: "TrampoLivre", dominio: "trampolivre.com.br" },
  { organizacao: "Sonora", dominio: "sonora.com.br" },
];

export const tituloExemplosDominio = "Onde fica o domínio:";
export const exemplosDominio = [
  { antes: "contato@", dominio: "essebanco.com.br", depois: "" },
  { antes: "", dominio: "essebanco.com.br", depois: "/extrato" },
];
