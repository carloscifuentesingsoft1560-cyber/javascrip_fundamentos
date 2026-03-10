// 1. tipo de entero y decimal

const entero = 42
const decimal = 3.14
console.log(typeof entero, typeof decimal);

// 2. notacion cientifica

const cientifico = 5e3

// 3. infinitos y Nan

const infinito = Infinity
const noEsUnNumero = NaN

// Operaciones aritmeticas
// 1. suma, resta, multiplicacion y division

const suma = 5 + 3;
const resta = 5 - 3;
const multiplicacion = 5 * 3;
const division =5 / 3;

//2. Modúlo y exponenciación

const modulo = 15 % 8;
const exponenciacion = 2 ** 3;

//Precisión 

const resultado = 0.1 + 0.2
console.log(resultado.toFixed(1));
console.log(resultado.toFixed(1));
console.log(resultado === 0.3);

//operaciones avanzadas
const raizCuadrada = Math.sqrt(16);
const valorAbsoluto = Math.abs(-7);
const aleatorio = Math.random()
console.log(raizCuadrada.toFixed(0));
console.log(valorAbsoluto.toFixed(0));
console.log(aleatorio.toFixed(0));

