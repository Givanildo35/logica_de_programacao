// crie um programa que utiliza loop while para calcular a soma dos numeros de 1 a 100
let soma = 0;
let i = 1;

while (i<=100){
    soma +=i;
    i++;
    console.log(soma);
}

console.log(`Soma de 1 a 100 :${soma}`)