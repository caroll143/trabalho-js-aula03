// Trabalho Final - Aula 03

// 1. Criando objeto principal
const aluno = {
    nome: "Carollini",
    idade: 22,
    curso: "ADS",
    disciplinas: ["JavaScript", "Banco de Dados", "Engenharia de Software"]
};

console.log("Objeto principal:");
console.log(aluno);


// 2. Iteração no objeto (for...in)
console.log("\nIteração no objeto:");

for (let prop in aluno) {
    console.log(prop + ": " + aluno[prop]);
}


// 3. Iteração no array (for...of)
console.log("\nDisciplinas:");

for (let disc of aluno.disciplinas) {
    console.log(disc);
}


// 4. Comparação entre objetos
console.log("\nComparação:");

const aluno2 = aluno;

console.log(aluno === aluno2);


// 5. Cópia por referência
console.log("\nCópia por referência:");

const copiaReferencia = aluno;

copiaReferencia.nome = "Maria";

console.log(aluno);


// 6. Cópia com spread
console.log("\nCópia com spread:");

const copiaSpread = { ...aluno };

copiaSpread.nome = "João";

console.log("Cópia:", copiaSpread);
console.log("Original:", aluno);


// 7. Converter para JSON
console.log("\nObjeto em JSON:");

const alunoJSON = JSON.stringify(aluno);

console.log(alunoJSON);
