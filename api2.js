// 1. Obtener datos (GET)
async function obtenerUsuarios() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }
    const usuarios = await respuesta.json();
    console.log(usuarios);
  } catch (error) {
    console.error("Error al consumir la API:", error);
  }
}

// 2. Enviar datos (POST)
async function crearUsuario() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: 'foo',
      })
    });
    const creado = await respuesta.json();
    console.log("Usuario creado:", creado);
  } catch (error) {
    console.error("Error al enviar datos:", error);
  }
}

obtenerUsuarios();
crearUsuario();
