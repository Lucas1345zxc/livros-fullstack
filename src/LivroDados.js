import { useState } from "react";
import ControleLivros from "./controle/ControleLivros";
import { useNavigate } from "react-router-dom";

const controleLivros = new ControleLivros();

export default function LivroDados() {
    const navigate = useNavigate();

    const [livro, setLivro] = useState({
        titulo: "",
        autor: "",
        ano: ""
    });

    const tratarInput = (e) => {
        const { name, value } = e.target;
        setLivro({ ...livro, [name]: value });
    };

    const salvar = async (e) => {
        e.preventDefault();

        const novoLivro = {
            ...livro,
            ano: Number(livro.ano),
            codigo: "" // o código será gerado pelo MongoDB
        };

        await controleLivros.incluirLivro(novoLivro);

        navigate("/"); // volta pra lista
    };

    return (
        <main className="container mt-4">
            <h1 className="mb-4">Adicionar Livro</h1>

            <form onSubmit={salvar}>
                <div className="mb-3">
                    <label className="form-label">Título</label>
                    <input
                        className="form-control"
                        name="titulo"
                        value={livro.titulo}
                        onChange={tratarInput}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Autor</label>
                    <input
                        className="form-control"
                        name="autor"
                        value={livro.autor}
                        onChange={tratarInput}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Ano</label>
                    <input
                        className="form-control"
                        name="ano"
                        type="number"
                        value={livro.ano}
                        onChange={tratarInput}
                        required
                    />
                </div>

                <button className="btn btn-primary" type="submit">
                    Salvar
                </button>
            </form>
        </main>
    );
}
