console.log("\n--- 3. CALLBACK Y PROMISE ---");

// CALLBACK: función que se pasa como argumento y se ejecuta después
function procesarDato(dato, callback) {
    console.log("Procesando:", dato);
    callback(dato.toUpperCase());
}

procesarDato("javascript", resultado => {
    console.log("Callback ejecutado:", resultado);
});

// PROMISE: representa una operación futura 
const verificarNumero = numero => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (numero > 5) {
                resolve(`Éxito: ${numero} es mayor a 5`);
            } else {
                reject(`Error: ${numero} no es mayor a 5`);
            }
        }, 10000);
    });
};

// Ejecución de la promesa
verificarNumero(8)
    .then(respuesta => console.log("Promise (.then):", respuesta))
    .catch(error => console.error("Promise (.catch):", error));