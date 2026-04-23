let lista = [1, 2, 3, 4, 5, 4, 5, 2, 5, 6], qntRepete = [], arrayRepetidos = [];

for(let i = 0; i < lista.length; i++){
    qntRepete[i] = 0;
    for(let j = 1; j < lista.length; j++){
        if(lista[i] == lista[j]){
            qntRepete[i]++;
        }
    }
    if(qntRepete[i] > 1){
        arrayRepetidos.push(lista[i]) 
    }
}
arrayRepetidos.sort((a, b) => a - b);

let tam = arrayRepetidos.length;
for(let i = 0; i < tam; i++){
    for(let j = 1; j < tam; j++){
        if(arrayRepetidos[i] == arrayRepetidos[j]){
            arrayRepetidos.splice(i, 1);
            tam--;
        }
    }
}
console.log("Os números que aparecem mais de uma vez são: ");
console.log(arrayRepetidos);

