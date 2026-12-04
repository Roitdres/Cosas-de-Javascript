const persona = {
    nombre: "ada",
    cuidad: "Lima",

};
console.log(persona);
const edad2 = 28;
const nombre = "Valeria";
const activo = true;
let direccion;
//console.log(edad.t);
const a = "10";
const b = "20";

// TODO: convierte a y b a número y guarda la suma en suma
const suma = a + b;
Number(suma)
console.log(typeof suma);
console.log("===============================================================");
/*const edad = 16;
const tieneEntrada = true;
const estaInvitado = true;

// TODO: combina las condiciones con && y ||
const puedeEntrar = false;
if (tieneEntrada = true && edad >= 18) {
    console.log(puedeEntrar);


}**/

const logueado = false;

// TODO: usa el operador ternario

const mensaje = logueado ? "Bienvenido":"Inicia sesion";


console.log(mensaje);
for(let i =1 ;i <= 5 ;i++ ){
  result=7*i;
  console.log("7 x " + i + " = " + result);
}

function contarVocales(texto) {
  let total = 0;
  const vocales = "aeiou";
  // TODO: recorre cada letra de texto con for...of
  // y suma 1 a total si la letra está en vocales
 
for(const letra of texto ){
  let vocal = vocales.split()
  if (letra === vocal){
    total +=1
  }
}
  

  
  return total;
}