export const caso01 = {
  id: "d2-c01",
  fixo: true,
  encaminhadoPor: "Seu Antônio",
  notaMorador: "Esse vem do endereço certinho do banco. Agora é verdade, né?",
  remetente: "seguranca@essebanco.com.br",
  assunto: "Seu cartão foi bloqueado por segurança",
  link: "essebanco.com.br/desbloqueio",
  linkReal: "essebanco.com.br.desbloqueio-seguro.net/cartao",
  corpo: "Identificamos compras suspeitas e bloqueamos o seu cartão. Para desbloquear, confirme o número do cartão e a senha na nossa página segura (com cadeado).",
  sinaisPresentes: [
    {
      regraId: "link-nao-oficial",
      elementoId: "link",
      explicacao: 'O texto mostra essebanco.com.br, mas o destino real é essebanco.com.br.desbloqueio-seguro.net. O trecho antes da barra termina em desbloqueio-seguro.net, e não em essebanco.com.br. O nome do banco no começo é só disfarce.',
    },
    {
      regraId: "pede-dados",
      elementoId: "corpo",
      explicacao: "Banco não pede número do cartão nem senha por mensagem.",
    },
  ],
  ehPhishing: true,
  explicacaoGeral: "o remetente parece oficial, mas o endereço do remetente pode ser falsificado. Por isso, confira sempre para onde o link leva de verdade. E o cadeado só mostra que a conexão é protegida, não que o site é do banco: página falsa também pode ter cadeado.",
  consequencia: "Seu Antônio digitou o número do cartão e a senha na página falsa. No mesmo dia, apareceram compras que ele não fez. Ele ligou para o banco pelo número que fica no verso do cartão, bloqueou o cartão, contestou as compras e trocou a senha.",
  fontes: [
    'livro, 2.3: "Ao posicionar o mouse sobre o link, muitas vezes é possível ver o endereço real" / "Caso a página falsa utilize conexão segura [...] o endereço [...] será diferente do endereço correspondente ao site verdadeiro" / "não considere que uma mensagem é confiável com base na confiança que você deposita em seu remetente"',
    'Banco via Internet: "Instituições financeiras não contatam pessoas pedindo senhas [...] dados de cartão"',
    'Caiu?: "Conteste a compra" / "solicite bloqueio ou cancelamento" / "Altere imediatamente a senha"',
    'Serpro: "usando o nome da empresa só no início do endereço, como em "banco.site-falso.com""',
  ],
};

export const caso02 = {
  id: "d2-c02",
  encaminhadoPor: "Léo",
  notaMorador: "Eu não comprei nada!! Clico pra cancelar?",
  remetente: "compras@pixelpaly.com",
  assunto: "Compra aprovada: cancele em até 2 horas",
  link: "pixelplay.com/cancelar",
  linkReal: "pixelpaly.com/cancelar",
  corpo: "Sua compra do jogo Lendas de Aço (R$ 289,90) foi aprovada. Não reconhece? Cancele pelo link antes que o valor seja cobrado.",
  sinaisPresentes: [
    {
      regraId: "remetente-nao-oficial",
      elementoId: "remetente",
      explicacao: "Leia devagar: pixelpaly.com, e não pixelplay.com. Trocar duas letras de lugar é um truque comum para imitar o domínio oficial.",
    },
    {
      regraId: "link-nao-oficial",
      elementoId: "link",
      explicacao: "O texto mostra pixelplay.com, mas o destino real é pixelpaly.com, com as letras trocadas.",
    },
    {
      regraId: "pressa-ameaca",
      elementoId: "assunto",
      tambemEm: ["corpo"],
      explicacao: '"Cancele em até 2 horas" e "antes que o valor seja cobrado": o susto da compra e o prazo curto são para você clicar sem pensar.',
    },
  ],
  ehPhishing: true,
  explicacaoGeral: "uma compra que você não fez assusta, e é exatamente isso que o golpista quer. Na dúvida, entre no site ou no app da loja digitando o endereço você mesmo e confira as suas compras lá.",
  consequencia: "Léo entrou com a conta dele na página falsa para \"cancelar\" a compra. O golpista trocou a senha e levou os jogos da conta. Léo recuperou a conta pelo suporte oficial da PixelPlay, trocou a senha em todas as contas onde usava a mesma e ativou a verificação em duas etapas.",
  fontes: [
    'Evite Fraudes: "Confira o endereço do site (URL), antes de acessar o link" / "Digite o endereço do site (URL) diretamente no navegador" / "Golpistas criam páginas e apps falsos que imitam organizações conhecidas"',
    'Não se Deixe Enganar: "Quer que faça algo sem tempo para pensar?"',
    'Caiu?: "Altere imediatamente a senha, em todas as contas onde for usada" / "Ative a verificação em duas etapas"',
  ],
};

export const caso03 = {
  id: "d2-c03",
  encaminhadoPor: "Marina",
  notaMorador: "Meu cartão venceu mês passado mesmo... deve ser isso, né?",
  remetente: "cobranca@sonora-pagamentos.com",
  assunto: "Seu plano Sonora foi suspenso",
  link: "sonora-pagamentos.com/cartao",
  linkReal: "sonora-pagamentos.com/cartao",
  corpo: "Não conseguimos cobrar a sua mensalidade. Para voltar a ouvir as suas músicas, informe os dados do seu cartão de crédito, com o código de segurança.",
  sinaisPresentes: [
    {
      regraId: "remetente-nao-oficial",
      elementoId: "remetente",
      explicacao: "A Sonora usa sonora.com.br. O e-mail vem de sonora-pagamentos.com: o nome da empresa com uma palavra a mais é outro domínio, que qualquer pessoa pode registrar.",
    },
    {
      regraId: "link-nao-oficial",
      elementoId: "link",
      explicacao: "O link não esconde nada, mas leva a sonora-pagamentos.com, e não a sonora.com.br.",
    },
    {
      regraId: "pede-dados",
      elementoId: "corpo",
      explicacao: "Pede os dados do cartão com o código de segurança por e-mail.",
    },
  ],
  ehPhishing: true,
  explicacaoGeral: "a história faz sentido (o cartão de Marina venceu mesmo), e é por isso que funciona. Para atualizar um cartão, entre no app ou no site oficial digitando o endereço, nunca pelo link da mensagem.",
  consequencia: "Marina digitou os dados do cartão na página falsa, e no dia seguinte apareceram compras que ela não fez. Ela contestou as compras e bloqueou o cartão pelo app do banco.",
  fontes: [
    'Evite Fraudes: "Digite o endereço do site (URL) diretamente no navegador" / "nunca use link ou app recebido por mensagem"',
    'Não se Deixe Enganar: "Envolve dinheiro, vantagem ou informações pessoais?"',
    'Caiu?: "Golpistas podem ter obtido os dados do seu cartão de crédito" / "Conteste a compra" / "solicite bloqueio ou cancelamento"',
  ],
};

export const caso04 = {
  id: "d2-c04",
  encaminhadoPor: "Seu Antônio",
  notaMorador: "Mais um do banco com link. Esse eu não abro de jeito nenhum, né?",
  remetente: "comunicados@essebanco.com.br",
  assunto: "Lembrete: o Essebanco nunca pede a sua senha",
  link: "app.essebanco.com.br/seguranca",
  linkReal: "app.essebanco.com.br/seguranca",
  corpo: "O Essebanco nunca pede senha, código ou dados do cartão por e-mail, SMS ou telefone. Veja mais dicas de segurança no nosso site.",
  sinaisPresentes: [],
  ehPhishing: false,
  explicacaoGeral: 'o destino real é igual ao texto, e o trecho antes da barra termina em essebanco.com.br. O "app." no começo é uma parte do próprio site do banco. O e-mail não pede nada. Mesmo assim, o remetente certo não prova nada sozinho: o que convence é o conjunto. Na dúvida, Seu Antônio pode ler as mesmas dicas digitando o endereço do banco.',
  consequencia: "Seu Antônio ficou com medo de todo e-mail do banco e deixou de ler o aviso que o ajudaria a se proteger.",
  fontes: [
    'Banco via Internet: "Instituições financeiras não contatam pessoas pedindo senhas [...]" / "Acesse o site oficial digitando o endereço (URL) diretamente no navegador"',
    'livro, 2.3: "não considere que uma mensagem é confiável com base na confiança que você deposita em seu remetente"',
    'MDN: "Ao controlar a parte "superior" de um nome de domínio [...] pode-se criar outros nomes de domínios (às vezes chamados de "subdomínios")"',
  ],
};

export const caso05 = {
  id: "d2-c05",
  encaminhadoPor: "Léo",
  notaMorador: "Eu fiz a pré-venda desse jogo mesmo. Mas esse link é seguro?",
  remetente: "loja@pixelplay.com",
  assunto: "Lendas de Aço já está na sua biblioteca",
  link: "pixelplay.com/biblioteca",
  linkReal: "pixelplay.com/biblioteca",
  corpo: "O jogo que você comprou na pré-venda foi liberado. Ele já aparece na sua biblioteca, no app ou no site da PixelPlay.",
  sinaisPresentes: [],
  ehPhishing: false,
  explicacaoGeral: "o destino real é igual ao texto e é o domínio oficial. O e-mail não pede dados nem pagamento, e Léo esperava por ele, porque fez a compra. Mesmo assim, o jeito mais seguro é abrir a biblioteca direto pelo app.",
  consequencia: "Léo achou que o jogo ainda não tinha sido liberado e abriu uma reclamação na loja à toa.",
  fontes: [
    'Não se Deixe Enganar: "Envolve dinheiro, vantagem ou informações pessoais?"',
    'Evite Fraudes: "Digite o endereço do site (URL) diretamente no navegador"',
  ],
};

export const casosFase2 = [caso01, caso02, caso03, caso04, caso05];
