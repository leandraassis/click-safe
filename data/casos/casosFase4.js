export const caso01 = {
  id: "d4-c01",
  fixo: true,
  canal: "conversa",
  encaminhadoPor: "Marina",
  notaMorador: "A minha vó recebeu isso do meu primo Tiago. Tem até a foto dele. Ela já está abrindo o app do banco. Pode mandar?",
  remetente: "(00) 97412-3388",
  perfil: "~Tiago",
  foto: "tiago",
  contatoSalvo: false,
  corpo: "Oi vó, troquei de número. Tô numa emergência, pode me mandar um Pix? Te devolvo amanhã. Não liga, que eu não posso falar agora.",
  sinaisPresentes: [
    {
      regraId: "numero-diferente",
      elementoId: "remetente",
      explicacao: "O número não está nos contatos da vó. A foto é do Tiago, mas foto se copia de qualquer rede social. O número de sempre do Tiago é o que está salvo.",
    },
    {
      regraId: "pressa-ameaca",
      elementoId: "corpo",
      explicacao: '"Tô numa emergência" e "não liga": a pressa e o pedido para não ligar servem para a vó não confirmar com o Tiago de verdade.',
    },
  ],
  ehPhishing: true,
  explicacaoGeral: "é o golpe do falso parente. O golpista usa a foto de alguém da família, diz que trocou de número e pede dinheiro com pressa. Antes de mandar qualquer valor, ligue para o número de sempre da pessoa. E não salve o número novo sem confirmar.",
  consequencia: "A vó da Marina mandou R$ 900 por Pix. O Tiago nunca trocou de número. Marina contestou o Pix pelo app do banco no mesmo dia e fez um boletim de ocorrência, mas só uma parte do dinheiro voltou.",
  fontes: [
    'Evite Fraudes: "A pessoa da foto é conhecida, mas o número do telefone é diferente? Desconfie! Golpistas usam fotos de redes sociais para enganar amigos e familiares." / "converse com a pessoa conhecida pelo contato de sempre" / "não salve o novo número sem confirmar antes" / "Desconfie de qualquer pedido de dinheiro • mesmo que seja comum na família"',
    'Não se Deixe Enganar: "pressa"',
    'Caiu?: "Conteste a transferência para acionar o MED" / "Quanto antes contestar, maior a chance de reaver os valores" / "Faça um boletim de ocorrência"',
  ],
};

export const caso02 = {
  id: "d4-c02",
  canal: "conversa",
  encaminhadoPor: "Léo",
  notaMorador: "O Gui, do meu time, pediu um código que chegou no meu celular. Ele é meu amigo, então posso passar, né?",
  remetente: "Gui (time)",
  foto: "gui",
  contatoSalvo: true,
  corpo: "Léo, mandei sem querer um código de 6 números pro seu celular. Me passa ele rapidinho? É urgente, o campeonato já vai começar!",
  sinaisPresentes: [
    {
      regraId: "pede-dados",
      elementoId: "corpo",
      explicacao: "Pede o código que chegou no celular do Léo. Esse código serve para entrar na conta dele: quem tem o código fica com a conta.",
    },
    {
      regraId: "pressa-ameaca",
      elementoId: "corpo",
      explicacao: '"Rapidinho" e "é urgente": a pressa é para o Léo passar o código sem pensar.',
    },
  ],
  ehPhishing: true,
  explicacaoGeral: "o contato está salvo, e o número é o de sempre do Gui. Mesmo assim, é golpe: a conta do Gui foi invadida, e quem escreve é o golpista. Código de verificação não se passa para ninguém, nem para amigo. Na dúvida, ligue para o Gui.",
  consequencia: "Léo passou o código, e o golpista entrou na conta dele. Em nome do Léo, pediu Pix para a turma toda. Léo recuperou a conta, ativou a verificação em duas etapas e avisou os contatos para não pagarem nada.",
  fontes: [
    'Evite Fraudes: "Não passe senhas nem códigos de verificação" / "Desconfie até de mensagens de conhecidos • a conta pode estar invadida" / "Por que golpistas querem acessar suas contas? Para se passar por você, [...] e enganar seus contatos."',
    'Não se Deixe Enganar: "pressa"',
    'Caiu?: "Ative a verificação em duas etapas" / "Alerte seus contatos se: • invadirem alguma conta sua"',
  ],
};

export const caso03 = {
  id: "d4-c03",
  canal: "sms",
  encaminhadoPor: "Seu Antônio",
  notaMorador: "Comprei um presente para o meu neto na PixelPlay, e agora querem uma taxa. É pouquinho. Pago logo?",
  remetente: "(00) 98877-1020",
  contatoSalvo: false,
  corpo: "ENTREGA JÁ: sua encomenda está retida. Pague a taxa de R$ 4,90 até hoje, ou ela volta para o remetente.",
  link: "entregaja-taxas.com/pagar",
  sinaisPresentes: [
    {
      regraId: "numero-diferente",
      elementoId: "remetente",
      explicacao: "Pela agenda, a Entrega Já só manda SMS do número 27100. Este SMS vem de um celular comum.",
    },
    {
      regraId: "link-nao-oficial",
      elementoId: "link",
      explicacao: 'O site da Entrega Já é entregaja.com.br. "entregaja-taxas.com" é outro domínio.',
    },
    {
      regraId: "pressa-ameaca",
      elementoId: "corpo",
      explicacao: '"Até hoje, ou ela volta": o prazo curto e o valor baixo são para o Seu Antônio pagar sem pensar.',
    },
  ],
  ehPhishing: true,
  explicacaoGeral: '"encomenda retida" é um dos golpes mais comuns. Taxa extra cobrada por outro canal, fora da loja onde a compra foi feita, é golpe. Para saber da entrega, Seu Antônio pode entrar no app da PixelPlay ou falar com ela pelos canais oficiais.',
  consequencia: "Seu Antônio pagou os R$ 4,90 com o cartão na página falsa. Uma semana depois, apareceram compras que ele não fez. Ele contestou as compras e bloqueou o cartão pelo app do banco.",
  fontes: [
    'Não se Deixe Enganar: "Suspeite de mensagens sobre: [...] encomenda retida"',
    'Evite Fraudes: "Fez uma compra e estão pedindo taxa extra por outro canal? Cuidado com o golpe! Além de você pagar a mais, podem clonar seu cartão e usar seus dados em fraudes." / "Na dúvida, contate a plataforma por canais oficiais" / "Confira o endereço do site (URL), antes de acessar o link"',
    'Caiu?: "Conteste a compra" / "Bloqueie o cartão de crédito"',
  ],
};

export const caso04 = {
  id: "d4-c04",
  canal: "sms",
  encaminhadoPor: "Seu Antônio",
  notaMorador: "O banco mandou mensagem sobre um Pix. Eu mandei mesmo um Pix para a minha filha hoje, mas agora tenho medo de tudo que fala de Pix.",
  remetente: "29290",
  contatoSalvo: true,
  corpo: "Essebanco: Pix de R$ 150,00 enviado para Lúcia S. hoje, às 10h12. Não reconhece? Ligue para o número no verso do seu cartão.",
  sinaisPresentes: [],
  ehPhishing: false,
  explicacaoGeral: "o número é o do banco na agenda. A mensagem não tem link e não pede nada: só avisa de um Pix que o próprio Seu Antônio fez, e manda ligar pelo número do cartão, um contato que ele já tem. Avisos assim ajudam a descobrir rápido um Pix que você não fez.",
  consequencia: "Seu Antônio achou que era golpe, ligou assustado para o banco e ficou uma hora na espera para ouvir que estava tudo certo.",
  fontes: [
    'Banco via Internet: "Ative alertas e notificações de movimentações em suas contas e cartões de crédito" / "Analise periodicamente notificações e extratos"',
    'Não se Deixe Enganar: "Pergunte-se, por exemplo: • tenho conta neste banco? • o valor cobrado confere?"',
  ],
};

export const caso05 = {
  id: "d4-c05",
  canal: "conversa",
  encaminhadoPor: "Marina",
  notaMorador: "A vó recebeu outra mensagem do Tiago. Depois de hoje cedo, ela não quer nem abrir. É golpe de novo?",
  remetente: "Tiago",
  foto: "tiago",
  contatoSalvo: true,
  corpo: "Oi, vó! No domingo eu almoço aí. Quer que eu leve alguma coisa da feira?",
  sinaisPresentes: [],
  ehPhishing: false,
  explicacaoGeral: "o número é o que está salvo nos contatos da vó, e a mensagem não pede dinheiro nem código, e não tem pressa. Na dúvida, a vó pode ligar para esse mesmo número. Desconfiar é bom, mas bloquear a família também tem um custo.",
  consequencia: "A vó da Marina não respondeu, e o Tiago passou o sábado sem saber se podia ir.",
  fontes: ['Evite Fraudes: "converse com a pessoa conhecida pelo contato de sempre"'],
};

export const casosFase4 = [caso01, caso02, caso03, caso04, caso05];
