// Como crear un array?

// 1. new Array() o Array()


const frutas = Array('manzana','platano','naranja')
console.log(frutas);

const soloUnNumero = Array(12)
console.log(soloUnNumero);// no es posible hacerlo con un numero

const numero = Array(1,2,3,4,5)
console.log(numero);//  se puede hacer para varios numeros


//2. sintaxis literal de un array
const unNumero = [4]
console.log(unNumero);

const arrayBasio = []
console.log(arrayBasio);//funciona cuando queremos inicializar un programa o tenga un array basio y despues llenarlo

const deportes =['futbol','tenis','rugby']
console.log(deportes);


//se pueden hacer arrys mixtos

const recipeIngredients = [
    'Frina',
    true,
    2,
    {
        ingredientes: 'Leche',
        cantidad: '1 copa'
    },
    false

]
console.log(recipeIngredients);

//acceder a los elementos de los arrays

const primeraFruta = frutas[0]
console.log(primeraFruta);

//tamaño de una propiedad (length)

const numeroDeFrutas = frutas.length
console.log(numeroDeFrutas);


// mutabilidad

frutas.push('sandia')
console.log(frutas);

// Inmutabilidad

const newFrutas = frutas.concat(['uvas','kiwi'])
console.log(frutas);
console.log(newFrutas);

//comprobar que el array con Array.isArray()


const isArray = Array.isArray(frutas)
console.log(isArray);

//ejercicio practico: la suma de todos los elementos de un array

const numbersArray = [1,2,3,4,5];
let sum = 0;

for (let i = 0; i < numbersArray.length; i++) {
    sum += numbersArray[i];
}
console.log(sum);
