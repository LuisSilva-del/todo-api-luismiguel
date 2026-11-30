// SERVICE: a logica de Categoria e o SQL que vai para o banco.

const { db } = require("../config/db");

async function listarCategorias() {
  const [linhas] = await db.query("SELECT * FROM categorias");
  return linhas;
}

async function buscarCategoriaPorId(id) {
  const [linhas] = await db.query("SELECT * FROM categorias WHERE id = ?", [
    id,
  ]);
  return linhas[0];
}

function validarCategoria(dados) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return "Envie os dados da categoria em JSON";
  }
  if (
    typeof dados.nome !== "string" ||
    !dados.nome.trim() ||
    dados.nome.length > 50
  ) {
    return "O nome deve ter entre 1 e 50 caracteres";
  }
  return null;
}

async function criarCategoria(dados) {
  const [resultado] = await db.query(
    "INSERT INTO categorias (nome) VALUES (?)",
    [dados.nome],
  );
  return await buscarCategoriaPorId(resultado.insertId);
}

async function deletarCategoria(id) {
  const [resultado] = await db.query("DELETE FROM categorias WHERE id = ?", [
    id,
  ]);
  return resultado.affectedRows > 0;
}

async function atualizarCategoria(id, dados) {
  const [resultado] = await db.query(
    "UPDATE categorias SET nome = ? WHERE id = ?",
    [dados.nome, id],
  );
  if (resultado.affectedRows === 0) return null;
  return await buscarCategoriaPorId(id);
}

module.exports = {
  validarCategoria,
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  deletarCategoria,
  atualizarCategoria,
};
