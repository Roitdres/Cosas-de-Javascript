function retraso2S(callback){
  setTimeout(callback,5000)
}
const mensaje = hola =>{
  console.log("Hola");
  
}
console.log("===========")
retraso2S(mensaje);

const retrasoS = (callback) => {
    setTimeout(callback , 7000)

}
retrasoS(mensaje);