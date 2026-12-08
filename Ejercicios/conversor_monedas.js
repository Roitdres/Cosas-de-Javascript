let continuar ;
do{
console.log( "\n--- CONVERSOR DE MONEDAS ---");
console.log("Monedas disponibles: 1. USD | 2. EUR | 3. MXN");
const Eur_dolar=0.92;
const USD_MXN =19.88;
const EUR_MXN = 21.60;

const validarNumero = function(valor) {
    if (typeof valor !== "number" || isNaN(valor)) {
        throw new Error(`El valor "${valor}" no es un número válido.`);
    }
};

function Conversor(cantidad ,destino){
validarNumero(cantidad);
    console.log("Eliga la moneda de destino");
    console.log("1.EUR");
    console.log("1.USD");
    console.log("1.MXN");
    switch(cantidad){
     case 1:
        break;
    case 2:
        convertirAEuros(cantidad);
        break;
    case 3:
        break;
    default :
     console.log("opcion no valida");
    }

}

const convertirAEuros = (dolares) => dolares * EUR_DOLAR;

try {
    console.log("En Euros:", ejecutarConversor(100, "EUR"));
    console.log("En Pesos:", ejecutarConversor(100, "MXN"));
} catch (error) {
    console.error("Error:", error.message);
}

console.log("Desea salir del programa (s/n)")
//continuar= 
}while(continuar== "s")