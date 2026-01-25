/*     escreva um programa que usa loop while para imprimprimir 
todos os numeros impares entre 1 e 20 */

let n = 0;
while (n<=20){
     n++; 
    
}
console.log(`Meu resultado ${n}`);

//correçao

let i = 1; // variavel inicial é 1
while (i<=20){ //enquanto o i for menor ou igual a 20
    if( i%2==1 ){ //se o valor dividido por 2 tiver resto 1 , console imprime numeros imparares, se tiver resto 0 iprime numeros pares.
        console.log(`Correçao ${i}`)
    }
    i++; //i+i+1
}
