
const frase = prompt("Ingrese una frase:")
const cant_letras = frase.length;
console.log(cant_letras);

for (let i = 0; i < cant_letras ; i++) {  
if (frase.charAt((i))  === "a" || frase.charAt((i)) === "e" || frase.charAt((i)) === "i" || frase.charAt((i)) === "o" || frase.charAt((i)) === "u" )
{ document.write(frase.charAt(i))} 
else {'no es vocal'}}