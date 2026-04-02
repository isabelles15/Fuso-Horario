function calcularFuso(){
    var inHoraBrasil = document.getElementById("inHoraBrasil");
    var outHoraFranca = document.getElementById("outHoraFranca");
    
    //obtém e converte o conteúdo do campo inHoraBrasil
    var horaBrasil = Number(inHoraBrasil.value);

    //Se não preencheu ou Not-a-Number (NaN)
    if(inHoraBrasil.value == "" || isNaN(horaBrasil)){
        alert("Informe a hora no Brasil corretamente");
        inHoraBrasil.focus(); //Posiciona em inHoraBrasil
        return;
    }
    var horaFranca = horaBrasil + 5;
    //se passar das 24h na França...
    if(horaFranca > 24){
        horaFranca = horaFranca - 24;
    }
    //exibe resposta (altera conteúdo do elemento outHoraFranca)
    outHoraFranca.textContent = "Hora na França: " + horaFranca.toFixed(2);

}
//Criar uma referência ao elemento btExibir e registrar evento associado a function
var btExibir = document.getElementById("btExibir");
btExibir.addEventListener("click", calcularFuso);