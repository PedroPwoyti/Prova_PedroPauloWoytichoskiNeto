let stringInicial = "Ornitorrinco", stringInversa, arrayString = [], arrayInverso = [];
stringInicial = stringInicial.toLowerCase();
arrayString = stringInicial.split("");

for(let j = arrayString.length -1; j >= 0; j--){
    arrayInverso.push(arrayString[j]);
}
stringInversa = arrayInverso.join("");
console.log(`O inverso da palavra ${stringInicial} é ${stringInversa}`);
