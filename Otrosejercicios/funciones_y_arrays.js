const colores = ["rojo", "verde", "azul"];
colores[1] = "amarillo";
console.log(colores.join(", ")); // rojo, amarillo, azul

extremos(["lunes", "martes", "miércoles"]);
function extremos(lista) {
  // TODO: obtén el primer y el último elemento de lista
  
  const primero = extremos[0];
  const ultimo = extremos[2];
  return primero + " y " + ultimo;
}

// leche, huevos, pan
const compras = ["arroz", "leche", "huevos"];
compras.shift();
compras.push("pan");
console.log(compras.join(", "));
console.log(compras.length);

function mayor(numeros) {
  let max = numeros[0];
  for (const num of max){

    if (num > max){
      
       max = num;

     }
    
  }
  // TODO: recorre numeros y actualiza max cuando encuentres uno más grande
  console.log(max);
  return max;
}