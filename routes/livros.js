const express = require("express");
const router = express.Router();

const { obterLivros, incluir, excluir } = require("../modelo/livro-dao");

router.get("/", async function (req, res) {
    const livros = await obterLivros();
    res.json(livros);
});

router.post("/", async function (req, res) {
    try {
        await incluir(req.body);
        res.json({ status: "Livro incluído com sucesso!" });
    } catch (erro) {
        res.json({ status: "Erro ao incluir livro", erro });
    }
});

router.delete("/:codigo", async function (req, res) {
    try {
        await excluir(req.params.codigo);
        res.json({ status: "Livro excluído com sucesso!" });
    } catch (erro) {
        res.json({ status: "Erro ao excluir livro", erro });
    }
});

module.exports = router;
