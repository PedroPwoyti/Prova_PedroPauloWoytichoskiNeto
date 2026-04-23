let string = "Ornitorrinco"
string = string.toLowerCase();

let arrayString = string.split("");

let arrayLetras = [];

let novoObjeto = {}

for(let i = 0; i < arrayString.length; i++){
    contador = 0;
    novoObjeto = {
        letra: "",
        freq: 0
    }
    for(let j = 0; j < arrayString.length; j++){
        if(arrayString[i] == arrayString[j]){
            contador++;
        }
    }
            novoObjeto.letra = arrayString[i];
            novoObjeto.freq = contador;
            arrayLetras[i] = novoObjeto;
}

let tam = arrayLetras.length;

for(let i = 0; i < tam; i++){
    for(let j = 1; j < tam; j++){
        if(arrayLetras[i] == arrayLetras[j]){
            arrayLetras.splice(i, 1);
            tam--;
        }
    }
}
console.log("A tabela de frequência das suas letras ficou:")
console.table(arrayLetras);