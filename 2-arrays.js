console.log("\n--- 2. MAP, FILTER Y REDUCE ---");

const numeros = [1, 2, 3, 4, 5, 6];
console.log("Original:", numeros);

// map transforma cada elemento
const dobles = numeros.map(n => n * 2);
console.log("map (dobles):", dobles);

// filter filtra según una condición
const pares = numeros.filter(n => n % 2 === 0);
console.log("filter (pares):", pares);

// reduce acumula los valores en un único resultado
const sumaTotal = numeros.reduce((acumulador, actual) => acumulador + actual, 0);
console.log("reduce (suma total):", sumaTotal);