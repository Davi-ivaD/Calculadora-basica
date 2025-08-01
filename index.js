function somar() {
     //Pegando os valores do html e convertendo para number no js
    const n1=Number(document.getElementById("num1").value);
    const n2=Number(document.getElementById("num2").value);


     //Somando os valores
    const soma = n1 + n2;

    //Colocando o resultado no html
    document.getElementById("Resultado"). textContent= "a soma é: " + soma;
}
function multiplicar(){
    //Pegando os valores do html e convertendo para number no js
    const n1=Number(document.getElementById("num1").value);
    const n2=Number(document.getElementById("num2").value);
    
    //multiplicando os valores
    const multiplicacao = n1 * n2

     //Colocando o resultado no html
     document.getElementById("Resultado"). textContent= "O valor da  multplicação: " + multiplicacao;
}
function dividir(){
    //Pegando os valores do html e convertendo para number no js
    const n1=Number(document.getElementById("num1").value);
    const n2=Number(document.getElementById("num2").value);
    
    //multiplicando os valores
    const divisão = n1 / n2

     //Colocando o resultado no html
     document.getElementById("Resultado"). textContent= "O valor da divisão é: " + divisão;
}
function subtrair(){
    //Pegando os valores do html e convertendo para number no js
    const n1=Number(document.getElementById("num1").value);
    const n2=Number(document.getElementById("num2").value);
    
    //multiplicando os valores
    const subtração = n1 - n2
     //Colocando o resultado no html

     document.getElementById("Resultado"). textContent= "O valor da subtração é: " + subtração;
}
