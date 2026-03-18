//recuperar do html os tipos de ingresso
let vagasPista = 100
let vagasSuperior = 200
let vagasInferior = 400
function comprar() {
    let ingressosGerais = document.getElementById('tipo-ingresso').value;

//configurar a quantidade
let quantidade = parseInt(document.getElementById('qtd').value);
if(quantidade <= 0){
    alert('Por favor, insira uma quantidade válida!');
    return;
}

//fazer com que seja subtraído (decrementado) do total de ingressos ao comprar
let campoPista = document.getElementById('qtd-pista');
let campoCadeiraSuperior = document.getElementById('qtd-superior');
let campoCadeiraInferior = document.getElementById('qtd-inferior');

if(ingressosGerais === "inferior"){
    if(quantidade > vagasInferior){
        alert('Erro! A quantidade excede os ingressos disponíveis!');
        return;   
    }
    vagasInferior -= quantidade; //a subtração tem que vir antes da atualização do layout para evitar o erro de na 2° compra, o total ser o inicial novamente
    campoCadeiraInferior.textContent = vagasInferior;
}else if(ingressosGerais === "superior"){
    if(quantidade > vagasSuperior){
        alert('Erro! A quantidade excede os ingressos disponíveis!');
        return;
    }
    vagasSuperior -= quantidade;
    campoCadeiraSuperior.textContent = vagasSuperior;
}else if(ingressosGerais === "pista"){
    if(quantidade > vagasPista){
        alert('Erro! A quantidade excede os ingressos disponíveis!');
        return;
    }
    vagasPista -= quantidade;
    campoPista.textContent = vagasPista;
}

//configurar alerts de erro quando quiser comprar ingresso a mais q o disponível (lá em cima);
//se eu deixasse aq embaixo, só seria lido depois das subtrações terem sido feitas com a quantidade negativa, e deixaria resultados absurdos

//limpar a quantidade após comprar os ingressos
document.getElementById('qtd').value = '';

}
