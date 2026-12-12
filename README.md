<div align="center">

<img src=".github/readme/titulo.png" alt="Tela de título do Click Safe" width="720">

# Click Safe

**Um jogo sobre golpes digitais.** Leia a mensagem, ache o sinal, salve a Vila.

[![Jogar agora](https://img.shields.io/badge/▶_JOGAR_AGORA-no_navegador-fee761?style=for-the-badge&labelColor=181425)](https://click-safe-game.vercel.app/)

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Phaser](https://img.shields.io/badge/Phaser-4.2-8b9bb4?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8.2-646cff?style=flat-square&logo=vite&logoColor=white)
![Pixel art](https://img.shields.io/badge/pixel_art-Endesga_32-b55088?style=flat-square)
![Conteúdo](https://img.shields.io/badge/conteúdo-Cartilha_do_CERT.br-3e8948?style=flat-square)

</div>

---

## 🎣 A história

Vila Conexa sofreu o **Dia do Anzol**: num só dia, milhares de mensagens falsas chegaram aos celulares da cidade, e centenas de moradores perderam dinheiro, senhas e contas.

Você é a nova triadora da **Central de Triagem Digital**. Os moradores encaminham as mensagens de que desconfiam, e você decide o que é seguro e o que é golpe. E você tem um motivo pessoal para estar ali: a sua avó caiu no golpe do falso parente, com uma mensagem que usava a **sua** foto, e perdeu o dinheiro da cirurgia no quadril. Cada real que você ganha vai para o fundo da cirurgia dela.

<div align="center">
<img src=".github/readme/gameplay.gif" alt="Provando os sinais de um golpe e mandando o e-mail para a lixeira" width="640">
</div>

## 🕹️ Como se joga

1. **Leia** a mensagem que o morador encaminhou.
2. **Prove o sinal:** clique numa regra do manual e no trecho da mensagem que a quebra. Não basta desconfiar, tem que apontar.
3. **Decida:** arraste a mensagem para a **LIXEIRA** (golpe) ou para **ENVIAR** (segura).
4. **Aprenda com o laudo:** cada caso termina com o que havia para perceber e o que aconteceu com o morador.

> Bloquear tudo também é erro. Uma mensagem verdadeira barrada prejudica quem confiou na Central.

## 📅 Uma semana na Central

| Dia | Tema | O que chega de novo |
|:---:|---|---|
| **1** | Phishing básico | O manual, o domínio oficial e o período de experiência, sem descontos |
| **2** | Olhe o link de perto | Passar o mouse no link mostra o **destino real** |
| **3** | Anexos e falsa autoridade | O **nome completo do anexo** e a **agenda de contatos** oficial |
| **4** | No celular | A janela do **celular**, com SMS, conversas e o *"Oi vó, troquei de número"* |

São **22 casos**, **6 regras** e **dois finais**, sem game over.

<div align="center">
<table>
  <tr>
    <td><img src=".github/readme/sinal.png" alt="Regra e trecho ligados, com SINAL CONFIRMADO na barra de tarefas" width="400"></td>
    <td><img src=".github/readme/celular.png" alt="O golpe do falso parente na janela do celular" width="400"></td>
  </tr>
  <tr>
    <td align="center"><sub>Provar o sinal: regra + trecho</sub></td>
    <td align="center"><sub>Dia 4: o golpe do falso parente</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src=".github/readme/resultado.png" alt="Tela de resultado do Dia 4 com o fundo da cirurgia" width="400"><br><sub>Fim do expediente: o que você ganhou e quanto falta para a cirurgia</sub></td>
  </tr>
</table>
</div>

## 🛡️ O que o jogo ensina

- remetente e link fora do **domínio oficial**, subdomínios enganosos e letras trocadas;
- **pressa, ameaça e pedido de segredo**;
- pedido de **senha, código ou dados do cartão**;
- **anexos** que são programas (`.exe`, `.scr`) ou escondem o tipo do arquivo;
- **falsa autoridade**: intimações, cobranças de energia;
- o **golpe do falso parente** e o código do WhatsApp pedido por um "amigo";
- a **taxa de encomenda retida** por SMS;
- e o que fazer depois de cair: contestar o Pix (MED), trocar as senhas, ativar a verificação em duas etapas e registrar boletim de ocorrência.

Todo sinal tem fonte, com citação literal, principalmente da **[Cartilha de Segurança para Internet do CERT.br](https://cartilha.cert.br)**. As marcas do jogo são fictícias (Essebanco, PixelPlay, Sonora, TrampoLivre...), e nenhum link é real.

## 💻 Rodando na sua máquina

Precisa do [Node.js](https://nodejs.org) instalado.

```bash
npm install        # instala o Phaser e o Vite
npm run dev        # abre o jogo em http://localhost:5173
npm run build      # gera a versão final em dist/
npm run preview    # testa a versão final
```

O build usa caminhos relativos (`base: "./"` no `vite.config.js`), então o conteúdo de `dist/` funciona em qualquer pasta: Vercel, itch.io ou um servidor qualquer.

## 🗂️ Como o código está organizado

```
data/            o conteúdo: casos de cada dia, regras, briefings, história e créditos
systems/         a lógica pura, sem Phaser: fila de casos, seleção, progressão e expediente
src/
  config/        o tema: cores da paleta, fonte e cursores
  scenes/        as cenas: título, cenas de texto, área de trabalho, resultado e menu
  ui/            os componentes: janelas, botões, ícones, barra de tarefas e efeitos
public/assets/   sprites, ícones, fonte bitmap e cursores
```

O conteúdo fica separado da lógica, e a lógica fica separada do Phaser. Para criar um caso novo, basta editar os arquivos de `data/`.

## 🎨 Créditos

- **Fonte:** [m6x11plus](https://managore.itch.io/m6x11), de Daniel Linssen.
- **Ícones:** [Desktop Icons](https://fatalblend.itch.io/desktop-icons), de FatalBlend. AGENDA e LIXEIRA são arte própria.
- **Paleta:** [Endesga 32](https://lospec.com/palette-list/endesga-32), de ENDESGA.
- **Conteúdo de segurança:** [CERT.br](https://cartilha.cert.br), fascículos *Golpes*, *Evite Fraudes*, *Caiu? Veja o que Fazer*, *Não se Deixe Enganar* e *Banco via Internet*. Também foram usados materiais do Serpro e do MDN Web Docs.
- **Inspirações:** *Papers, Please* (Lucas Pope) e *That's Not My Neighbor* (Nachotoons).
- **O resto da arte:** papel de parede, brasão, janelas, botões e fotos de perfil, feitos no Aseprite.

---

<div align="center">

Feito por **Leandra Assis** como atividade de extensão do curso de Engenharia de Software do Instituto Infnet, 2026.

*Caiu em um golpe? Não sinta vergonha: aja rápido.*

</div>
