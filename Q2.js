let lista = [1, 2, 3, 4, 5], qntPares = 0;

for(let i = 0; i < lista.length; i++){
    if(lista[i]%2 == 0){
        qntPares ++;
    }
}
console.log(`A quantidade de números pares dentro da sua lista é de ${qntPares} números`);