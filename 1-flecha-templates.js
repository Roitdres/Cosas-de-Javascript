console.log("--- 1. FLECHA, TEMPLATES, REST Y SPREAD ---");

//funcion flecha impplicita 
const sumar = (a, b) => a + b;
//funcion flecha explcita 
const saludar = nombre => {
    return `Hola ${nombre}, el resultado de 4 + 6 es ${sumar(4, 6)}`;
};

console.log(saludar("Andrés"));

//  Parámetro REST sirve para unir diferentes elementos y hacer un array 
const mostrarInvitados = (anfitrion, ...invitados) => {
    console.log(`Anfitrión: ${anfitrion}`);
    console.log("Lista de invitados (array):", invitados);
};

mostrarInvitados("Carlos", "Ana", "Luis", "María");

// Parametos SPREAD sirve para unir array o un valor y un array 
const primeros = [1, 2, 3];
const segundos = [4, 5, 6];

const todos = [...primeros, ...segundos];
console.log("Spread en arrays:", todos);


console.log("Número mayor con spread:", Math.max(...todos));


const usuarioBase = { nombre: "Andrés", rol: "Estudiante" };
const usuarioCompleto = { ...usuarioBase, lenguaje: "JavaScript" };
console.log("Spread en objetos:", usuarioCompleto);