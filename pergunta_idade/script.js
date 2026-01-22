 document.getElementById("calcularBtn").onclick = function(){
    let idade = prompt('Digite sua idade');
    //criar variavel ano atual
    let ano_atual=2026;
    //calculo
    let ano_nascimento = ano_atual - idade;

    alert(`Você nasceu em ${ano_nascimento}`);
     //DOM: Document Object Model
};
/*COMANDOS DOM PRINCIPAIS
document.getElementById('id');- pega o elemento pelo id
document.querySelector('.class') - pega primeiro com classe
document.querySelectorAll('tag') - pega todos elementos
element.innerHTML = 'texto' - mudança de conteudo HTML
element.onclick = function(){} - adiciona clique */