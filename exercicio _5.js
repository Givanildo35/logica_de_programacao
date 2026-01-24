// escreva uma programa que continua pedindo ao usuario para inserir uma senha ate que a senha correta seja digitada.



let senhaCorreta = "pensar"
let senhaDigitada = "";

while(senhaDigitada !== senhaCorreta){
    senhaDigitada = prompt("digite a senha:");

    if(senhaDigitada !== senhaCorreta){
        alert("senha Incorreta! Tente novamente.")
    }
}
alert("Senha correta, acesso liberado")

//git add .
//git commit -m (comentario aqui)
//git push -u origin master