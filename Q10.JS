let lista = [1, 2, -3, 4, -10, -16, 7, 8, -9];

let maiorNum, indiceMaior, menorNum, diferenca;

const acharMaior = (lista = []) =>{
    let maior = lista[0]; 
    for(let i = 0; i < lista.length; i++){
        if(maior < lista[i]){
            maior = lista[i];
        }
    }
    return maior;
}

const acharMenor = (lista = []) =>{
    let menor = lista[0]; 
    for(let i = 0; i < lista.length; i++){
        if(menor > lista[i]){
            menor = lista[i];
        }
    }
        return menor;
}

maiorNum = acharMaior(lista);
menorNum = acharMenor(lista);

diferenca = maiorNum - menorNum;
if(diferenca < 0){
    console.log(`A amplitude é: ${diferenca*-1}`);
}else{
    console.log(`A amplitude é: ${diferenca}`);
}