// 1. GENERIC EN FUNCIÓN: <T> actúa como un comodín de tipo que se define al llamar la función
var envolverEnArray = function (valor) {
    return [valor];
};
console.log(envolverEnArray(42)); // Infierido o explícito: number[]
console.log(envolverEnArray("Hola")); // string[]
var obtenerDato = function (dato) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve({ exito: true, dato: dato });
        }, 500);
    });
};
obtenerDato({ id: 1, curso: "TypeScript" })
    .then(function (res) { return console.log("Promise Genérica:", res.dato.curso); });
// 3. EVENT LISTENER TIPADO: se especifica qué tipo de elemento HTML es
var botonTs = document.getElementById("btn");
botonTs.addEventListener("click", function (e) {
    console.log("Clic en coordenada X: ".concat(e.clientX));
});
