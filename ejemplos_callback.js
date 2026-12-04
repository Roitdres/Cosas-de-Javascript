function saludar(nombre) {
  console.log("Hola, " + nombre);
}

function procesarUsuario(nombre, callback) {
  setTimeout( callback(nombre),5000);
}

procesarUsuario("Ana", saludar);
