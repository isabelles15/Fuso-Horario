function calcularMedia(){
    //criar uma referência aos Elementos da Página
    var inNome = document.getElementById("inNome");
    var inNota1 = document.getElementById("inNota1");
    var inNota2 = document.getElementById("inNota2");
    var outSituacao = document.getElementById("outSituacao");
    var outMedia = document.getElementById("outMedia");

    //Obtém os conteúdos dos campos de edição da página
    var nome = inNome.value;
    var nota1 = Number(inNota1.value);
    var nota2 = Number(inNota2.value);

    //Calcular a média das notas
    var media = (nota1 + nota2)/2;

    //Apresentar a média (Alterar o conteúdo do Elemento outMedia)
    outMedia.textContent = "A média das notas é: " + media.toFixed(1);
    //Criar a condição
    if (media >= 5){
        outSituacao.textContent = "Parabéns! " + nome + "Você está aprovado(a)";
        outSituacao.style.color = "blue";
    }else{
        outSituacao.textContent = "Ops!" +nome + "... Infelizmente você foi reprovado(a)";
        outSituacao.style.color = "red";
    }
    }
    //Criar uma referência ao elemento btResultado(botão)
    var btResultado = document.getElementById("btResultado");
    //Registra um evento associado ao botão, justamente para carregar a função
    btResultado.addEventListener("click",calcularMedia);