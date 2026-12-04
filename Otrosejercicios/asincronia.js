const catalogo = { 1: "Silla", 2: "Lámpara" };

function buscarProducto(id, callback) {
  // TODO: tras 10 ms, llama a callback(null, producto) o callback(new Error(...))

  setTimeout(() => {
    if (!id){
      callback(new Error("Producto no encontrado"));
    } else{
      callback(null, producto);
    }
  },10);
}
  


buscarProducto(2, (error, producto) => {
  if (error) return console.log("Error: " + error.message);
  console.log("Encontrado: " + producto);
});

setTimeout(() => {
  buscarProducto(9, (error, producto) => {
    if (error) return console.log("Error: " + error.message);
    console.log("Encontrado: " + producto);
  });
}, 30);