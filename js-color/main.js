'use strict' 
//comando para o navegador ser mais rigoroso ao avaliar a sintax do código

/* 
no java script é possivel tornar uma variavel do tipo string para
uma variavel do tipo number ou boliano 

como por exemplo:

    var nomeCliente = Leonid (nasce como uma String)
    var nomeCliente = 12 (se torna number)
    var nomeCliente = false (morre boliano, false ou true)

    apesar de ser possivel fazer isso, não é o ideal ao criar um código
*/

const botaoTrocarCor = document.getElementById("trocar-cor")
//trocarCor.innerText = "Aryely hevylyn"

//o js execulta depois do html
//quando for execultar a variavel do html é possivel 
//pegar essa variavel do html e alterar para outro nome no js 
//antes de apresentar ao cliente
//trocarCor se tornou aryely hevylyn antes de apresentar ao cliente

function trocarCor(){
   const cor = document.getElementById("cor").value
   document.documentElement.style.setProperty("--cor-bg", cor)
}

botaoTrocarCor.addEventListener("click", trocarCor)
//eventLister escuta um evento de entrada feito pelo usuario
//como passar o mouse, clicar, digitar, etc..
//a primeira palavra diz o que ele escuta (exemplo: click)
//a segunda palavra indica a função/ação que ele fará ao ouvir a informaçãO