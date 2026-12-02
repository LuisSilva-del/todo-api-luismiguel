function tratarErros(err, req, res, next) {
  console.error("ERRO:", err);

  if (err.type === "entity.parse.failed") {
    res.status(400).json({ erro: "O JSON enviado esta mal escrito" });
    return;
  }

  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    res.status(400).json({ erro: "A categoria informada nao existe" });
    return;
  }

  if (err.code === "ER_ROW_IS_REFERENCED_2") {
    res.status(409).json({ erro: "A categoria tem tarefas e nao pode ser apagada" });
    return;
  }

  res.status(500).json({ erro: "Erro interno do servidor" });
}

module.exports = tratarErros;
