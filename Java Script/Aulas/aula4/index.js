let meuNome = 'Fernando';
console.log(meuNome);

meuNome = 'João';
console.log(meuNome);  

function exibeNome(){
    let meuNome = 'Maria';
    console.log(meuNome);
}

exibeNome();

const minhaPrimeiraArrowFuncition = () => {
    console.log('Executei arrow function');
};

const exibeNomeArrow = () => {
    let meuNome = 'Maria arrow function';
    console.log(meuNome);
};

minhaPrimeiraArrowFuncition();
exibeNomeArrow();
