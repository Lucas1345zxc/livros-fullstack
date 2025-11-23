import { useEffect, useState } from "react";
import ControleLivros from "./controle/ControleLivros";

const controleLivros = new ControleLivros();

export default function LivroLista() {
    const [livros, setLivros] = useState([]);

    const carregar = async () => {
        const dados = await controleLivros.obterLivros();
        setLivros(dados);
    };

    const excluir = async (codigo) => {
        await controleLivros.excluir(codigo);
        carregar();
    };

    useEffect(() => {
        carregar();
    }, []);

    return (
        <main className="container mt-4">
            <h1 className="mb-4">Catálogo de Livros</h1>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Autor</th>
                        <th>Ano</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {livros.map((livro) => (
                        <tr key={livro.codigo}>
                            <td>{livro.titulo}</td>
                            <td>{livro.autor}</td>
                            <td>{livro.ano}</td>
                            <td>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => excluir(livro.codigo)}
                                >
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main>
    );
}
