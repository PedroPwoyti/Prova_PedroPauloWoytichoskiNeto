let lista = [1, 2, 3, 4, 5], soma = 0, media;

for(let i = 0; i < lista.length; i++){
    soma += lista[i];
}
media = soma/lista.length;
console.log(`A média da sua lista de números é: ${media}`);