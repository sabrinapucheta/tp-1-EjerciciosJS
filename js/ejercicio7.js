/*7.- Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.
Ejemplo: 

input: 15 , 3, 9


Output: El 15 es el número más grande
*/
const numero1 = parseInt(prompt("Ingrese un número:"));
const numero2 = parseInt(prompt("Ingrese otro número:"));
const numero3 = parseInt(prompt("Ingrese otro número mas:"));   
if (numero1 > numero2 && numero1 > numero3) { document.write("El " + numero1 + " es el número más grande"); }   
else if (numero2 > numero1 && numero2 > numero3) { document.write("El " + numero2 + " es el número más grande"); }
else { document.write("El " + numero3 + " es el número más grande"); }