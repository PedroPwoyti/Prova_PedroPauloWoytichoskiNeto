let lista = [1, 2, 3, 4, 5], somaPares = 0;

for(let i = 0; i < lista.length; i++){
    if(lista[i]%2 == 0){
        somaPares += lista[i];
    }
}
console.log(`A soma dos números pares de sua lista é ${somaPares}`);