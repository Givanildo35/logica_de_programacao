/* Crie um site que pergunte a idade do usuario e informe 
se ele é maior de idade (18 anos) */

let nome = prompt("Digite seu nome");
if(nome && nome.trim !==""){// trim remove espaço no inicio e no final
    document.writeln(`Olá, ${nome}! Bem vindo(a) ao meu site.`);
} else {
    document.writeln(`Olá, visitante! Bem vindo(a) ao meu site.`)};

let idade = prompt("Digite sua idade");
if(idade && idade >= 18){
    document.writeln(`${nome}Voce é maior de idade.`) 
} else{
    document.writeln(`${nome}Voce é menor de idade.`)}


// terminar codigo (REGEX),abaixo
if(!/^\d+$/.test(idade)){
    alert("texto")}