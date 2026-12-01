// Barra o pedido se o :id da URL nao for um numero inteiro positivo.

function validarId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ erro: "O id deve ser um numero inteiro positivo" });
    return;
  }

  next();
}

module.exports = validarId;
