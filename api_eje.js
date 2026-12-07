fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then((response) => response.json())
  .then((data) => {
    console.log(data)
  })

  const API_URL = 'https://api.ejemplo.com/usuarios';

  async function obtenerPokemon() {
  try {
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/1`);
    if (!respuesta.ok) {
      throw new Error("No se encontró el Pokémon");
    }

    const data = await respuesta.json();
    console.log("Nombre:", data.name);
    console.log("Altura:", data.height);
    console.log("Imagen:", data.sprites.front_default);
  } catch (error) {
    console.error("Error al consumir la API:", error.message);
  }
}
async function obtenerVariosPokemon(ids) {
  try {
    // 1. Creamos un arreglo de promesas (una petición por cada ID)
    const promesas = ids.map((id) =>
      fetch(("https://pokeapi.co/api/v2/pokemon-species/" + id)).then((res) => {
        if (!res.ok) throw new Error(`Error con el ID ${id}`);
        return res.json();
      })
    );

    // 2. Esperamos a que todas las peticiones terminen al mismo tiempo
    const pokemones = await Promise.all(promesas);

    // 3. Recorremos los resultados
    pokemones.forEach((pokemon) => {
      console.log(`ID: ${pokemon.id} | Nombre: ${pokemon.name}`);
      console.log("Imagen:", pokemon.sprites.front_default);
    });
  } catch (error) {
    console.error("Ocurrió un error:", error.message);
  }
}

// Llamas a la función pasando los IDs que quieras en un arreglo
obtenerVariosPokemon([1052]);

obtenerPokemon();


 /*cosas aparte 
 1 bulbasaur
2 ivysaur
 5charmeleon
10 caterpie
15 beedrill
17pidgeotto
19rattata
25 pikachu
500 emboar
105 marowak
510 liepard
*/