console.log("--- 1. FLECHA, TEMPLATES, REST Y SPREAD ---");


const sumar = (a, b) => a + b;

const saludar = nombre => {
    return `Hola ${nombre}, el resultado de 4 + 6 es ${sumar(4, 6)}`;
};

console.log(saludar("Andrés"));

// Parametro REST  el ... agrupa varios argumentos en un solo array
const mostrarInvitados = (anfitrion, ...invitados) => {
    console.log(`Anfitrión: ${anfitrion}`);
    console.log("Lista de invitados (array):", invitados);
};

mostrarInvitados("Carlos", "Ana", "Luis", "María");

// Parametro SPREAD el ... expande elementos de un array u objeto
const primeros = [1, 2, 3];
const segundos = [4, 5, 6];

const todos = [...primeros, ...segundos];
console.log("Spread en arrays:", todos);


console.log("Número mayor con spread:", Math.max(...todos));


const usuarioBase = { nombre: "Andrés", rol: "Estudiante" };
const usuarioCompleto = { ...usuarioBase, lenguaje: "JavaScript" };
console.log("Spread en objetos:", usuarioCompleto);