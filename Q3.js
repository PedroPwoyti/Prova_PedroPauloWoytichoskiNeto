let lista = [2, 3, 5, 2, 1], maior = lista[0];

for(let i = 0; i < lista.length; i++){
    if(lista[i] > maior){
        maior = lista[i];
    }
}
console.log(`O maior número da sua lista é o: ${maior}`);