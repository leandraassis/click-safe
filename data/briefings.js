export const briefingFase1 = {
  remetente: "chefia@vilaconexa.gov.br",
  assunto: "Boas-vindas à Central de Triagem",
  paragrafos: [
    "Boas-vindas ao seu primeiro dia!",
    "Desde o Dia do Anzol, os moradores encaminham para nós as mensagens que acham suspeitas. Seu trabalho é ler cada uma, provar os sinais com as REGRAS e decidir: golpe vai para a LIXEIRA; mensagem segura é ENVIADA de volta ao morador.",
    "Para achar o domínio: num e-mail, é o que vem depois do @. Num link, é o que vem antes da primeira barra (/). O que vem depois da barra é só uma página do site. Há exemplos nas REGRAS.",
    "Atenção: bloquear uma mensagem verdadeira também prejudica quem confiou em nós.",
  ],
  assinatura: "Chefia",
  avisoFimDoDia: "Hoje relevamos, mas a partir de amanhã seus erros custarão caro.",
};

export const briefingFase2 = {
  remetente: "chefia@vilaconexa.gov.br",
  assunto: "A Anzol mudou de tática",
  paragrafos: [
    "Bom dia. Acabou o período de experiência: a partir de hoje, salário integral. E os erros também custam o dobro.",
    "A Anzol mudou de tática. Agora o remetente pode parecer oficial, e o link mostra um endereço, mas leva a outro. Passe o mouse sobre o link para ver o destino real.",
    "Olhe o trecho logo antes da primeira barra (/): ele precisa terminar com o domínio oficial. app.essebanco.com.br/seguranca termina em essebanco.com.br: é do banco. essebanco.com.br.golpe.net/cartao termina em golpe.net: não é.",
    "Nova regra na janela REGRAS: pedido de senha, código ou dados do cartão.",
  ],
  assinatura: "Chefia",
  avisoFimDoDia: "Amanhã chegam os anexos. E vamos começar a conferir os contatos.",
};

export const briefingFase3 = {
  remetente: "chefia@vilaconexa.gov.br",
  assunto: "Agora a Anzol manda arquivos",
  paragrafos: [
    "Bom dia. A Anzol começou a mandar anexos. Abrir um arquivo desses pode instalar um programa que rouba senhas ou controla o computador à distância.",
    'Passe o mouse sobre o anexo para ver o nome completo. "fatura.pdf" pode ser, na verdade, "fatura.pdf.exe": um programa disfarçado de documento.',
    "E cuidado com quem se diz autoridade. Polícia, prefeitura e empresas sérias não mandam ameaças nem pedem segredo. Na área de trabalho, agora tem a AGENDA com os contatos oficiais da Vila. Confira o remetente lá.",
    "Nova regra na janela REGRAS: anexo que é programa ou esconde o tipo do arquivo.",
  ],
  assinatura: "Chefia",
  avisoFimDoDia: "Amanhã a Central passa a receber mensagens de celular.",
};

export const briefingFase4 = {
  remetente: "chefia@vilaconexa.gov.br",
  assunto: "Hoje chegam mensagens de celular",
  paragrafos: [
    "Bom dia. Hoje os moradores vão encaminhar prints do celular: SMS e mensagens do app de conversas. Eles abrem na janela do CELULAR.",
    "No celular, quem manda é um número. Confira se é o número de sempre. O banco e as empresas mandam SMS dos números da AGENDA, e o celular avisa quando o número não está nos contatos.",
    "Mensagem de conhecido também engana. A foto pode ser copiada, e a conta da pessoa pode ter sido invadida. Pediram dinheiro ou um código? Desconfie.",
    "Nova regra na janela REGRAS: mensagem de um número que não é o de sempre.",
  ],
  assinatura: "Chefia",
  avisoFimDoDia: "Fim da semana. A Central agradece o seu trabalho.",
};
