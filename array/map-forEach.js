// metodos que iteran sobre el array
//medotso que NO modifican el array original


// map()

const numero = [1,2,3,4,5];
const raizCuadradaDeNumeros = numero.map(num => num * num);

console.log(numero);
console.log(raizCuadradaDeNumeros);

//map() devuelve un nuevo array con los resultados de la función proporcionada aplicada a cada elemento
//map() NO MODIFICA el array original

//forEach()
//forEach() ejecuta una función en cada elemento del array

const colores = ['rojo','rosado','blue']

const iterarColores = colores.forEach(color => console.log(color));
console.log(colores);
console.log(iterarColores);

// ejercicio: fahrenheit a celcius conversion

const temperaturasEnFarenheit = [32,68,95,104,212];
const temperaturasEnCelsius = temperaturasEnFarenheit.map(fahrenheit => (5/9) * (fahrenheit - 32));

console.log('temperaturas En Farenheit: ', temperaturasEnFarenheit);
console.log('temperaturas En Celsius: ', temperaturasEnCelsius);

//ejercicio: suma de los elemntos de un array

const newNumeros = [1,2,3,4,5];

let sum = 0;

newNumeros.forEach(number => {sum += number

});
console.log('Array de numeros: ', newNumeros);
console.log('Suma de numeros: ', sum);


