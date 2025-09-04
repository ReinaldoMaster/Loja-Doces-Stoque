import readline from "readline-sync";

let num1 = parseFloat(readline.question("Digite o 1º número: "));
let num2 = parseFloat(readline.question("Digite o 2º número: "));

let soma = num1 + num2;
let subtracao = num1 - num2;
let multiplicacao = num1 * num2;
let divisao = num1 / num2;

console.log("A Soma é: "+ soma);
console.log("A Subtração é: "+ subtracao);
console.log("A Multiplicação é: "+ multiplicacao);
console.log("A Divisão é: "+ divisao);
