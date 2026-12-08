// Recebe dois números e retorna a multiplicação deles
function multiplicar(a: number, b: number): number {
    return a * b;
}

// Recebe um nome e retorna "Olá " + nome
function saudacao(nome: string): string {
    return 'Olá ' + nome;
}

const resultado: number = multiplicar(6, 7);
const mensagem: string = saudacao('Flávio');

console.log(resultado);
console.log(mensagem);
