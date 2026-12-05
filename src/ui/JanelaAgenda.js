export function popularJanelaAgenda(scene, janela, contatos, rodape) {
  let y = 22;

  contatos.forEach(({ nome, servico, email }) => {
    const descricao = scene.add.text(6, y, `${nome}: ${servico}`, {
      fontSize: "9px",
      fontFamily: "monospace",
      color: "#cccccc",
      wordWrap: { width: 220 },
    });
    y += descricao.height;

    const endereco = scene.add.text(6, y, email, {
      fontSize: "9px",
      fontFamily: "monospace",
      color: "#ffffff",
    });
    y += endereco.height + 3;

    janela.add([descricao, endereco]);
  });

  const textoRodape = scene.add.text(6, y + 3, rodape, {
    fontSize: "9px",
    fontFamily: "monospace",
    color: "#ffcc66",
    wordWrap: { width: 220 },
  });
  janela.add(textoRodape);
}
