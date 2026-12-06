export const caso01 = {
  id: "d3-c01",
  fixo: true,
  encaminhadoPor: "Seu Antônio",
  notaMorador: "É da empresa de luz, o endereço é o mesmo da agenda. Abro o anexo pra ver o valor?",
  remetente: "faturas@energizavila.com.br",
  assunto: "Fatura vencida: evite o corte da energia hoje",
  corpo: "Sua fatura de novembro está em atraso. Abra o arquivo em anexo para ver o valor e o código de barras, e pague hoje para evitar o corte.",
  anexo: "fatura_novembro.pdf",
  anexoReal: "fatura_novembro.pdf.exe",
  sinaisPresentes: [
    {
      regraId: "anexo-perigoso",
      elementoId: "anexo",
      explicacao: 'O nome completo é fatura_novembro.pdf.exe. O ".pdf" no meio é disfarce: o arquivo termina em ".exe", então é um programa, e não uma fatura.',
    },
    {
      regraId: "pressa-ameaca",
      elementoId: "assunto",
      tambemEm: ["corpo"],
      explicacao: '"Evite o corte da energia hoje" e "pague hoje para evitar o corte": a ameaça e o prazo são para você abrir o arquivo sem pensar.',
    },
  ],
  ehPhishing: true,
  explicacaoGeral: "o remetente é igual ao da agenda, e mesmo assim é golpe. O endereço do remetente pode ser falsificado, e o anexo pode estar infectado. Por isso, desconfie de anexos até de quem você conhece. Para ver uma conta, entre no app ou no site da empresa digitando o endereço.",
  consequencia: 'Seu Antônio abriu o "PDF", e nada apareceu na tela. Era um programa que roubou as senhas salvas no computador. Ele passou o antivírus, apagou o arquivo, trocou as senhas e ativou a verificação em duas etapas.',
  fontes: [
    'livro, cap. 12: "tenha cuidado com extensões ocultas [...] "exemplo.txt.scr" [...] será mostrado como "exemplo.txt""',
    'livro, cap. 10: "desconfie de arquivos anexados à mensagem mesmo que tenham sido enviados por pessoas ou instituições conhecidas (o endereço do remetente pode ter sido falsificado e o arquivo anexo pode estar infectado)"',
    'livro, 3.3: e-mails falsificados "de alguém conhecido, solicitando que você clique em um link ou execute um arquivo anexo"',
    'Não se Deixe Enganar: "ameaça" / "pressa"',
    'Caiu?: "Execute uma verificação completa com antivírus" / "Exclua arquivos suspeitos" / "Altere imediatamente a senha" / "Ative a verificação em duas etapas"',
  ],
};

export const caso02 = {
  id: "d3-c02",
  encaminhadoPor: "Marina",
  notaMorador: "Uma intimação da polícia?! Eu não fiz nada... Preciso abrir pra saber o que é!",
  remetente: "intimacoes@delegacia-vilaconexa.com",
  assunto: "Intimação: compareça em 48 horas ou será conduzida",
  corpo: "Você está sendo investigada em um processo. Os detalhes estão no documento em anexo. Não comente com ninguém até o depoimento.",
  anexo: "intimacao_processo.scr",
  anexoReal: "intimacao_processo.scr",
  sinaisPresentes: [
    {
      regraId: "remetente-nao-oficial",
      elementoId: "remetente",
      explicacao: "Pela agenda, a Delegacia usa delegacia@vilaconexa.gov.br. O e-mail vem de delegacia-vilaconexa.com, que é outro domínio.",
    },
    {
      regraId: "pressa-ameaca",
      elementoId: "assunto",
      tambemEm: ["corpo"],
      explicacao: '"Em 48 horas ou será conduzida" e "Não comente com ninguém": a ameaça e o pedido de segredo são para você agir com medo, sem pedir ajuda a ninguém.',
    },
    {
      regraId: "anexo-perigoso",
      elementoId: "anexo",
      explicacao: '".scr" é um programa (uma proteção de tela), e não um documento. Intimação não vem como programa.',
    },
  ],
  ehPhishing: true,
  explicacaoGeral: 'a Anzol usa o medo da polícia. Ameaça, prazo e pedido de segredo ("não comente com ninguém") são sinais de golpe: o segredo serve para ninguém avisar que é golpe. Na dúvida, confirme pela agenda ou vá pessoalmente à Delegacia.',
  consequencia: 'Marina abriu a "intimação", e o programa deu ao golpista o controle do computador. Ela passou o antivírus, apagou o arquivo e trocou as senhas, e perdeu dois dias de trabalho para reinstalar o computador.',
  fontes: [
    'Não se Deixe Enganar: "ameaça" / "pressa" / "obediência à autoridade" / "pedido de segredo" / "confirme a história com a organização ou pessoa" / "use um contato oficial ou já conhecido"',
    'Caiu?: "um programa que permite controlar seu computador à distância" / "Execute uma verificação completa com antivírus" / "Reinstale o sistema se não conseguir remover o malware"',
    'livro, cap. 12: "exemplo.scr"',
  ],
};

export const caso03 = {
  id: "d3-c03",
  encaminhadoPor: "Léo",
  notaMorador: "Minha equipe passou no campeonato!! Só falta instalar esse programa.",
  remetente: "eventos@vilaconexa-gov.net",
  assunto: "Instale até amanhã ou sua equipe será desclassificada",
  corpo: "Parabéns, sua equipe se classificou no campeonato de e-sports da Vila! Todos os jogadores precisam instalar o programa antitrapaça, que está em anexo.",
  anexo: "AntiTrapaca_Campeonato",
  anexoReal: "AntiTrapaca_Campeonato.exe",
  sinaisPresentes: [
    {
      regraId: "remetente-nao-oficial",
      elementoId: "remetente",
      explicacao: 'Pela agenda, os eventos da Prefeitura vêm de eventos@vilaconexa.gov.br. Este vem de vilaconexa-gov.net: o hífen e o ".net" fazem dele outro domínio.',
    },
    {
      regraId: "pressa-ameaca",
      elementoId: "assunto",
      explicacao: '"Até amanhã ou será desclassificada": o medo de perder a vaga é para Léo instalar sem pensar.',
    },
    {
      regraId: "anexo-perigoso",
      elementoId: "anexo",
      explicacao: 'O nome completo termina em ".exe": é um programa. Se um campeonato precisar de um programa, ele estará no site ou no app oficial, e não num anexo.',
    },
  ],
  ehPhishing: true,
  explicacaoGeral: "o golpe usa uma notícia boa e real (o campeonato de e-sports do Dia 1). Programas se instalam só pelo site ou pela loja oficial. Na dúvida, Léo pode confirmar no balcão da prefeitura ou pelo e-mail da agenda.",
  consequencia: 'O "antitrapaça" era um programa que roubou a senha da conta PixelPlay de Léo e mandou o mesmo arquivo para os colegas da equipe. Léo passou o antivírus, trocou a senha, ativou a verificação em duas etapas e avisou a equipe.',
  fontes: [
    'livro, 4.1: "Vírus propagado por e-mail: recebido como um arquivo anexo a um e-mail cujo conteúdo tenta induzir o usuário a clicar sobre este arquivo [...] envia cópias de si mesmo para os e-mails encontrados nas listas de contatos"',
    'Não se Deixe Enganar: "pressa" / "use um contato oficial ou já conhecido"',
    'Caiu?: "um malware que furta suas senhas" / "Altere imediatamente a senha" / "Ative a verificação em duas etapas"',
  ],
};

export const caso04 = {
  id: "d3-c04",
  encaminhadoPor: "Seu Antônio",
  notaMorador: "Tem anexo. Agora todo anexo é vírus, né?",
  remetente: "saude@vilaconexa.gov.br",
  assunto: "Resultado do seu exame de sangue",
  corpo: "O resultado do exame que o senhor fez na segunda-feira está em anexo e também no app Saúde da Vila. Traga uma cópia na consulta do dia 2.",
  anexo: "resultado_exame.pdf",
  anexoReal: "resultado_exame.pdf",
  sinaisPresentes: [],
  ehPhishing: false,
  explicacaoGeral: "o remetente é igual ao da agenda, o nome completo do anexo é igual ao que aparece, Seu Antônio esperava o resultado, e o e-mail não pede nada nem ameaça. Mesmo assim, qualquer arquivo pode ter vírus. O jeito mais seguro é abrir o resultado pelo app Saúde da Vila, que o próprio e-mail cita.",
  consequencia: "Seu Antônio chegou à consulta sem o resultado e precisou remarcar.",
  fontes: [
    'livro, cap. 12: "atualmente isso já não é mais válido", sobre extensões perigosas',
    'Não se Deixe Enganar: "Envolve dinheiro, vantagem ou informações pessoais?" / "use um contato oficial ou já conhecido"',
  ],
};

export const caso05 = {
  id: "d3-c05",
  encaminhadoPor: "Marina",
  notaMorador: "Um e-mail da polícia! Tô com medo de abrir. É golpe?",
  remetente: "delegacia@vilaconexa.gov.br",
  assunto: "Seu boletim de ocorrência foi registrado",
  corpo: "Recebemos o boletim de ocorrência que a senhora fez pela internet. O número do registro é 2026/1184. Guarde este número. A Delegacia não pede pagamento nem dados por e-mail.",
  sinaisPresentes: [],
  ehPhishing: false,
  explicacaoGeral: "o remetente é igual ao da agenda, e o e-mail só confirma o boletim que Marina fez. Não tem anexo, ameaça, prazo nem pedido. Autoridade de verdade também manda e-mail; o que muda é o tom e o que ela pede.",
  consequencia: "Marina achou que o registro não tinha sido feito e fez outro boletim, repetido, à toa.",
  fontes: [
    'Caiu?: "Faça um boletim de ocorrência"',
    'Não se Deixe Enganar: "confirme a história com a organização ou pessoa"',
  ],
};

export const casosFase3 = [caso01, caso02, caso03, caso04, caso05];
