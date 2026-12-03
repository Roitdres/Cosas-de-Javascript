"use strict";
let mensaje = 'Hola mundo';
//   se define el tipo al llamar la función
const envolverEnArray = (valor) => {
    return [valor];
};
console.log(envolverEnArray(42));
console.log(envolverEnArray("Hola"));
const obtenerDato = (dato) => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ exito: true, dato });
        }, 500);
    });
};
obtenerDato({ id: 1, curso: "TypeScript" })
    .then(res => console.log("Promise Genérica:", res.dato.curso));
// 3. EVENT LISTENER TIPADO: se especifica qué tipo de elemento HTML es
const botonTs = document.getElementById("btn");
botonTs.addEventListener("click", (e) => {
    console.log(`Clic en coordenada X: ${e.clientX}`);
});
