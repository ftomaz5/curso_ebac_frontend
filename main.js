// Array de objetos com nome e nota dos alunos
const alunos = [
    { nome: 'Ana', nota: 8.5 },
    { nome: 'Bruno', nota: 5.0 },
    { nome: 'Carla', nota: 6.0 },
    { nome: 'Diego', nota: 4.5 },
    { nome: 'Elisa', nota: 9.2 },
    { nome: 'Fábio', nota: 7.0 }
];

// Retorna apenas os alunos com nota maior ou igual a 6
const filtrarAprovados = (listaDeAlunos, notaMinima = 6) =>
    listaDeAlunos.filter(({ nota }) => nota >= notaMinima);

const aprovados = filtrarAprovados(alunos);

console.log('Alunos aprovados (nota >= 6):');
aprovados.forEach(({ nome, nota }) => {
    console.log(`- ${nome}: ${nota.toFixed(1)}`);
});
