// Importações do projeto
let teclado = require('prompt-sync')();

//Entrada de dados
let valor1 = teclado('Digite o primeiro valor: ');
let valor2 = teclado('Digite o segundo valor: ');

//Processamento
let v1 = parseInt(valor1);
let v2 = parseInt(valor2);
let soma = v1 + v2;

let teste = 'teste';


//Saída
console.log('Você digitou o valor', valor1);
console.log(`Você digitou o valor ${valor2}`);
console.log(`Resultado: ${soma}`);





