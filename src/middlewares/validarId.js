// Barra o pedido se o :id da URL nao for um numero inteiro positivo.

function validarId(req, res, next) {
  const id = Number(req.params.id);

  if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ erro: "O id deve ser um numero inteiro positivo" });
    return;
  }
  next();
}

module.exports = validarId;
