let string = "Ornitorrinco", arrayString = [], qntVogais = 0;
string = string.toLowerCase();
//console.log(string)
arrayString = string.split("");

for(let i = 0; i < arrayString.length; i++){
    if(arrayString[i] == "a" || arrayString[i] == "e" || arrayString[i] == "i" || arrayString[i] == "o" || arrayString[i] == "u" ){
        qntVogais++;
    }
}
console.log(`A sua palavra tem ${qntVogais} vogais`);
