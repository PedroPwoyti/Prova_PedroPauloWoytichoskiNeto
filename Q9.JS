let stringPrimeira = "Girafarigo", arrayPrimeira = [], arrayInvertida = [], stringInvertida;
stringPrimeira = stringPrimeira.toLowerCase();
arrayPrimeira = stringPrimeira.split("");

for(let i = stringPrimeira.length; i >= 0; i--){
    arrayInvertida.push(arrayPrimeira[i]);
}
stringInvertida = arrayInvertida.join("");
if(stringInvertida == stringPrimeira){
    console.log("A palavra é um palindodromo")
}else{
    console.log("A palavra não é um palindodromo")
}
