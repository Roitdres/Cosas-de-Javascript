let mensaje ='Hola mundo';

//   se define el tipo al llamar la función
const envolverEnArray = <T>(valor: T): T[] => {
    return [valor];
};

console.log(envolverEnArray<number>(42));      
console.log(envolverEnArray<string>("Hola"));   

//   útil para respuestas de APIs con distintos tipos de datos
interface Resultado<T> {
    exito: boolean;
    dato: T;
}

const obtenerDato = <T>(dato: T): Promise<Resultado<T>> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ exito: true, dato });
        }, 500);
    });
};

obtenerDato({ id: 1, curso: "TypeScript" })
    .then(res => console.log("Promise Genérica:", res.dato.curso));

// 3. EVENT LISTENER TIPADO: se especifica qué tipo de elemento HTML es
const botonTs = document.getElementById("btn") as HTMLButtonElement;

botonTs.addEventListener("click", (e: MouseEvent) => {
    console.log(`Clic en coordenada X: ${e.clientX}`);
});