const estoque = [
    {id: 2035, titulo: 'Harry Potter', autor: 'J.K. Rowling', quantidade: 12},
    {id: 3547, titulo: 'O Senhor dos Anéis', autor: 'J.R.R. Tolkien', quantidade: 15},
    {id: 4426, titulo: 'O Livro das Fadas', autor: 'Anderson Lima', quantidade: 20},
    {id: 9139, titulo: 'O Programador Pragmático', autor: 'Andrew Hunt', quantidade: 7},
];


const adicionaLivro = (id, titulo, autor, quantidade) => {
    estoque.push({
        id,
        titulo, 
        autor, 
        quantidade
    });
};

adicionaLivro(3437, 'Código Limpo', 'Robert C. Martin', 18);
console.log(estoque);


const removeLivro = (idDoLivro) => {
    const existeIdNoEstoque = !!estoque.find(livro => livro.id === idDoLivro);
    if (!existeIdNoEstoque) {
        for(let indice = 0; indice < estoque.length; indice++) {
            if (estoque[indice].id === idDoLivro) {
                console.log(`O livro com id ${idDoLivro} foi removido do estoque.`);
                estoque.splice(indice, 1);
                break;
            }
        }
    }
    else {
        console.log(`O livro com id ${idDoLivro} não existe no estoque.`);
    }
};
removeLivro(4426);
console.log(estoque);


const atualizarQuantidade = (idDoLivro, novaQuantidade) => {
    const existeIdNoEstoque = !!estoque.find(livro => livro.id === idDoLivro);
    if (existeIdNoEstoque) {
        for (let livro of estoque) {
            if (livro.id === idDoLivro) {
                livro.quantidade = novaQuantidade;
                console.log(`A quantidade do livro com id ${idDoLivro} foi atualizada para ${novaQuantidade}.`);
                break;
            }
        }
    } else {
        console.log(`O livro com id ${idDoLivro} não existe no estoque.`);
    }
};
atualizarQuantidade(2035, 10);
console.log(estoque);


const listarLivros = () => {
    if(estoque.length === 0) {
        console.log('O estoque está vazio.');
    } else {
        console.log(`o estoque possui ${estoque.length} títulos.`);
        for (let livro of estoque) {
            console.log(`
                ID: ${livro.id}
                Livro: ${livro.titulo}
                Autor: ${livro.autor}
                Quantidade: ${livro.quantidade}
            `);
        }
    }
};
listarLivros();

adicionarLivro(1972, 'Marketing Digital', 'Philip Kotler', 25);
adicionarLivro(1984, 'A Revolução dos Bichos', 'George Orwell', 30);
adicionarLivro(2001, 'O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 22);

listarLivros();

const adicionaDaLista = (listaNovos) => {
    for (let livro of listaNovos) {

        const { id, titulo, autor, quantidade } = livro;
        adicionaLivro (id, titulo, autor, quantidade);
    }
    console.log(`${listaNovos.length} livros foram adicionados ao estoque.`);
};

adicionaDaLista(listaNovosLivros);
console.log(estoque);

const executaEMostraLista = (acao, mostraLista) => {
    console.log('Vou executar');
    acao();
    console.log('Acabei de executar');
    mostraLista();
};

executaEMostraLista(() => adicionaLivro(3437, 'Código Limpo', 'Robert C. Martin', 18), () =>listarLivros());

executaEMostraLista(() => adicionaLivro(3437, 'Código Limpo', 'Robert C. Martin', 18), listarLivros)