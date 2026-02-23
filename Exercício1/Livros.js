class Livro{
    constructor(titulo, autor, anoPublicacao, numeroPaginas){
        this.titulo = titulo;
        this.autor = autor;
        this.anoPublicacao = anoPublicacao;
        this.numeroPaginas = numeroPaginas;
    }

    //Métodos: getTitulo, getAutor
    getTitulo(){
        return this.titulo;
    }

    getAutor(){
        return this.autor;
    }

}

let livros = [
    new Livro("Romeu e Julieta", "Shakespeare", 1591, 200),
    new Livro("O pequeno principe", "Antoine de Saint-Exupéry", 1943, 160),
    new Livro("Memorias Postumas de Bras Cubas", "Machado de Assis", 1881, 400)
]

console.log(livros.length)
for (let i = 0; i< livros.length; i++){
    console.log(`Nome do Livro:`, livros[i].getTitulo(),
                `pertence ao autor:`, livros[i].getAutor())
}
