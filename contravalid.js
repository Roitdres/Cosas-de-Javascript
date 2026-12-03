/*
function contrasenaValida(string){
  if (string == "2Fj(jjbFsuj"  ){
    return true;
  } else if (string == "eoZiugBf&g9"){
    return true;
  }
  return false;

}*/
const contrasenaValida =contra  => {
  if (contra == "2Fj(jjbFsuj"  ){
    return true;
  } else if (contra == "eoZiugBf&g9"){
    return true;
  }
  return false;
    
} 






console.log(contrasenaValida("2Fj(jjbFsuj")) // true
console.log(contrasenaValida("eoZiugBf&g9")) // true
console.log(contrasenaValida("hola")) // false
console.log(contrasenaValida("")) // false