/*5.- Escribe un programa de tres líneas que pida un número, pida otro número y escriba el resultado de sumar estos dos números.
Nota: Tener en cuenta la siguiente función: parseInt
https://developer.mozilla.org/es/docs/Web/JavaScript/Referencia/Objetos_globales/parseInt
*/

const numero1 = parseInt(prompt("Ingrese un número:"));
const numero2 = parseInt(prompt("Ingrese otro número:"));
document.write("Esos numeros sumados dan: " + (numero1 + numero2));