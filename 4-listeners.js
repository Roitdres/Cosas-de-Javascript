console.log("\n--- 4. EVENT LISTENERS ---");

const boton = document.getElementById("btn");
const caja = document.getElementById("caja");


boton.addEventListener("click", evento => {
    console.log("Botón presionado. Tipo de evento:", evento.type);
});


caja.addEventListener("input", evento => {
    console.log(`Texto actual: ${evento.target.value}`);
});