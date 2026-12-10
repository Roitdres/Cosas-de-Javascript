const form = document.querySelector("#form");
const input = document.querySelector("#nombre");
const resultado = document.querySelector("#resultado");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nombre = input.value.trim().toLowerCase();
  resultado.textContent = "Cargando...";

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
    if (res.status === 404) throw new Error("Ese Pokémon no existe");
    if (!res.ok) throw new Error(`Error HTTP ${res.status}`);

    const p = await res.json();

    resultado.innerHTML = `
      <h2>${p.name} (#${p.id})</h2>
      <img src="${p.sprites.front_default}" alt="${p.name}">
      <p>Tipos: ${p.types.map((t) => t.type.name).join(", ")}</p>
      <p>Altura: ${p.height / 10} m | Peso: ${p.weight / 10} kg</p>
    `;
  } catch (error) {
    resultado.textContent = error.message;
  }
});