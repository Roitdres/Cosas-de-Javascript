const API = "https://pokeapi.co/api/v2/pokemon";

const lista = document.querySelector("#lista");
const detalle = document.querySelector("#detalle");
const mensaje = document.querySelector("#mensaje");
const form = document.querySelector("#form");
const busqueda = document.querySelector("#busqueda");

// ---------- FETCH ----------
// Una función que pide datos a la API y devuelve el JSON
async function pedir(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`); // fetch no falla solo con 404
  return respuesta.json();
}

// ---------- Cargar la lista ----------
async function cargarLista() {
  try {
    const datos = await pedir(`${API}?limit=12`);
    // datos.results = [{ name, url }, ...]
    lista.innerHTML = datos.results
      .map((p) => `<button class="card" data-nombre="${p.name}">${p.name}</button>`)
      .join("");
  } catch (error) {
    mensaje.textContent = "No se pudo cargar la lista: " + error.message;
  }
}

// ---------- DELEGACIÓN DE EVENTOS ----------
// Un solo listener en el padre (#lista) para todos los botones
lista.addEventListener("click", (e) => {
  const card = e.target.closest(".card"); // ¿el clic fue dentro de una tarjeta?
  if (!card) return;
  mostrarDetalle(card.dataset.nombre);    // dataset lee el data-nombre del HTML
});

// ---------- Mostrar el detalle de un Pokémon ----------
async function mostrarDetalle(nombre) {
  mensaje.textContent = "Cargando…";
  try {
    const p = await pedir(`${API}/${nombre}`);
    detalle.innerHTML = `
      <img src="${p.sprites.front_default}" alt="${p.name}">
      <h2>${p.name} (#${p.id})</h2>
      <p>Tipos: ${p.types.map((t) => t.type.name).join(", ")}</p>
      <p>Altura: ${p.height / 10} m | Peso: ${p.weight / 10} kg</p>`;
    mensaje.textContent = "";
  } catch (error) {
    detalle.innerHTML = "";
    mensaje.textContent = `No se encontró "${nombre}" (${error.message})`;
  }
}

// ---------- addEventListener en un formulario ----------
form.addEventListener("submit", (e) => {
  e.preventDefault(); // evita que la página se recargue
  mostrarDetalle(busqueda.value.trim().toLowerCase());
});

cargarLista();
