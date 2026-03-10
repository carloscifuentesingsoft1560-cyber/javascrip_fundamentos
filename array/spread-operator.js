//1. copia de un array
const ArrayOriginal = [1,2,3,4,5]
const ArrayCopia = [...ArrayOriginal]

console.log(ArrayOriginal);
console.log(ArrayCopia);

console.log('----------------------');

//2. combiancaiones de array

const array1 = [1,2,3,4]
const array2 = [5,6,7,8]
const combacionDeArrays = [...array1, ...array2]

console.log(array1);
console.log(array2);
console.log(combacionDeArrays);

console.log('------------------');

//3. crear arrays con elementos adicionales

const arrayBase = [1,2,3]
const arraysConElementosAdicionales = [...arrayBase, 4,5,6]

console.log(arrayBase);
console.log(arraysConElementosAdicionales);

console.log('-------------');


//4. pasar elementos de una funcion

function sum(a, b, c) {
    return a + b + c
     
}

const numeros =[1, 2, 3]
const resultado = sum(...numeros)

console.log(resultado);
