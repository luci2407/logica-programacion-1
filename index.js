const prompt = require('prompt-sync')();

let entrada = prompt("Ingresa tres números: ");
let partes = entrada.split(",");

const numbers = [
  Number(partes[0]),
  Number(partes[1]),
  Number(partes[2])
];

const numbersDesc = numbers.slice().sort(function (a, b) {
  return b - a;
});
console.log(numbersDesc);

numbers.sort(function (a, b) {
  return a - b;
});
console.log(numbers);