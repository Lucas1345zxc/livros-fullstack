export interface Livro {
    codigo: string;
    titulo: string;
    autor: string;
    ano: number;
}

class ControleLivros {
    private baseURL = "http://localhost:3030/livros";

 
    async obterLivros(): Promise<Livro[]> {
        const resposta = await fetch(this.baseURL);
        return resposta.json();
    }

   
    async incluirLivro(livro: Livro): Promise<boolean> {
        const resposta = await fetch(this.baseURL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(livro)
        });

        return resposta.ok;
    }

    
    async excluir(codigo: string): Promise<boolean> {
        const resposta = await fetch(`${this.baseURL}/${codigo}`, {
            method: "DELETE"
        });

        return resposta.ok;
    }
}

export default ControleLivros;
