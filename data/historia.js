// Prólogo: as 4 telas que aparecem antes do briefing do Dia 1.
export const prologo = [
  {
    titulo: "A vó",
    paragrafos: [
      "Sua vó criou você sozinha. Foi ela quem ensinou você a ler, a cozinhar e a atravessar a rua olhando para os dois lados.",
      "Hoje ela quase não sai de casa. A artrose no quadril piorou, e cada passo dói. O médico disse que só uma cirurgia, com uma prótese, resolve.",
      "A fila do SUS é longa. Por isso, ela passou anos juntando dinheiro para fazer a cirurgia numa clínica particular.",
    ],
  },
  {
    titulo: "O Dia do Anzol",
    paragrafos: [
      "Há três meses, numa segunda-feira, os celulares de Vila Conexa não pararam de apitar. Eram milhares de mensagens falsas: do banco, da prefeitura, de lojas e até de parentes.",
      "Até a noite, centenas de moradores tinham perdido dinheiro, senhas e contas.",
      "Os jornais chamaram aquele dia de Dia do Anzol. A quadrilha por trás das mensagens joga iscas e espera alguém morder, como numa pescaria. Ninguém sabe quem eles são.",
    ],
  },
  {
    titulo: "O golpe",
    paragrafos: [
      "Naquele dia, sua vó também recebeu uma mensagem de um número novo, com a sua foto:",
      '"Oi vó, troquei de número. Tô numa emergência, pode me mandar um Pix?"',
      "Ela mandou tudo o que tinha guardado. Não era você.",
      'Vó: "Que vergonha. Como eu fui cair nisso?"',
      'Você: "A senhora não teve culpa. Eles fazem isso todo dia, com todo mundo."',
    ],
  },
  {
    titulo: "A Central",
    paragrafos: [
      "Depois do Dia do Anzol, a prefeitura de Vila Conexa abriu a Central de Triagem Digital. Os moradores encaminham as mensagens que acham suspeitas, e um triador decide o que é golpe.",
      "Você se candidatou no mesmo dia. O salário vai para um só lugar: o fundo da cirurgia da vó.",
      "Hoje é o seu primeiro dia.",
    ],
  },
];

export const cenasEmCasa = {
  1: [
    {
      titulo: "Casa, à noite",
      paragrafos: [
        "A vó está na poltrona, com o celular na mão.",
        'Vó: "Recebi a sua mensagem dizendo que chegava às sete. Liguei para o seu número antigo para ver se era você mesmo. Desculpa, filha."',
        'Você: "Não precisa pedir desculpa, vó. A senhora fez certo."',
        "Ela sorri, mas ainda olha para o celular como se ele pudesse morder.",
      ],
    },
  ],
  2: [
    {
      titulo: "Casa, à noite",
      paragrafos: [
        'Vó: "Chegou uma mensagem do banco dizendo que meu cartão foi bloqueado. Tem um link. Você pode olhar antes de eu abrir?"',
        "Você olha. O endereço é quase igual ao do Essebanco, mas não é o mesmo.",
        'Você: "Não abre, vó. Na dúvida, a gente liga para o banco pelo número do cartão."',
        "É a primeira vez, desde o Dia do Anzol, que ela pede a sua ajuda.",
      ],
    },
  ],
  3: [
    {
      titulo: "Casa, à noite",
      paragrafos: [
        "A clínica ligou. Abriu uma vaga para a cirurgia da vó, mas eles só seguram a data até o fim da semana. Para marcar, é preciso pagar a entrada de R$ 600.",
        'Vó: "Se não der, filha, tudo bem. Eu espero a fila."',
        "Você abre o extrato e faz as contas mais uma vez.",
      ],
    },
  ],
  4: [
    {
      titulo: "Casa, à noite",
      paragrafos: [
        'Hoje um morador encaminhou um "Oi vó, troquei de número". Você reconheceu cada palavra.',
        "Você conta isso para a vó. Ela fica em silêncio um tempo.",
        'Vó: "Então não foi só comigo."',
        'Você: "Não foi. E a gente pode se proteger, vó. Eu tenho uma ideia."',
      ],
    },
  ],
};

// Primeira tela de cada final.
export const finalFundoAlcancado = {
  titulo: "Sábado",
  paragrafos: [
    "No sábado, você paga a entrada. A cirurgia fica marcada para o mês que vem.",
    'Vó: "Daqui a pouco eu vou na feira sozinha de novo. Você vai ver."',
    "Pela primeira vez em meses, ela ri alto.",
  ],
};

export const finalFundoNaoAlcancado = {
  titulo: "Sábado",
  paragrafos: [
    "Faltou pouco. A clínica não segurou a vaga, e a vó continua na fila do SUS.",
    'Vó: "Eu perdi o dinheiro, filha. Mas olha o que eu ganhei de volta."',
    "Ela segura a sua mão. Ela voltou a confiar em você, e você nela.",
  ],
};


export const telasFinaisComuns = [
  {
    titulo: "A palavra-secreta",
    paragrafos: [
      "Naquela noite, vocês duas combinam uma palavra-secreta, que só vocês sabem.",
      "Se um dia chegar uma mensagem pedindo dinheiro, mesmo com a sua foto e a sua voz, a vó vai ligar para o número de sempre e perguntar a palavra.",
      'Vó: "E se a pessoa não souber?"',
      'Você: "Aí a senhora já sabe."',
      "FIM",
    ],
  },
  {
    titulo: "Se proteja",
    paragrafos: [
      "Os golpes deste jogo acontecem todos os dias, de verdade.",
      "- Confira quem enviou e para onde o link leva.\n- Desconfie de pressa, ameaça e vantagem boa demais.\n- Pediram dinheiro em nome de alguém? Ligue para o número de sempre.\n- Combine uma palavra-secreta com a sua família.\n- Caiu em um golpe? Não sinta vergonha: aja rápido.",
      "Saiba mais na Cartilha de Segurança do CERT.br: cartilha.cert.br",
    ],
  },
];
