const clientesActivos = [
  { id: 1, nombre: "María González", ciudad: "Guayaquil", saldo: 6200 },
  { id: 2, nombre: "Carlos Mendoza", ciudad: "Quito", saldo: 3400 },
  { id: 3, nombre: "Mateo Silva", ciudad: "Quito", saldo: 8900 },
  { id: 4, nombre: "Lucía Torres", ciudad: "Cuenca", saldo: 1500 },
  { id: 5, nombre: "Mariana Vega", ciudad: "Guayaquil", saldo: 12400 }
];

const clientesInactivos = [
  { id: 3, nombre: "Mateo Silva", ciudad: "Quito", saldo: 8900 }, // Duplicado intencional (id: 3)
  { id: 6, nombre: "Martín Paredes", ciudad: "Quito", saldo: 5100 },
  { id: 7, nombre: "Elena Ríos", ciudad: "Guayaquil", saldo: 450 },
  { id: 5, nombre: "Mariana Vega", ciudad: "Guayaquil", saldo: 12400 }, // Duplicado intencional (id: 5)
  { id: 8, nombre: "Jorge Zambrano", ciudad: "Cuenca", saldo: 7300 }
];