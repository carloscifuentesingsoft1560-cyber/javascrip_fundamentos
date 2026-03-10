// metodos que iteran un array
// metodos que no modifican el array original (inmutabilidadcont)

//filter()
const numeros = [1,2,3,4,5,6,7,8,9,10];
const numeroPares = numeros.filter(numero => numero % 2 === 0)

console.log(numeros);
console.log(numeroPares);

// reduce() - caso 1

const numerosReducuidos = [1,2,3,4,5];
const sum = numerosReducuidos.reduce((acumulador, currentValue)=> acumulador + currentValue, 0);

console.log(numerosReducuidos);
console.log(sum);

// reduce() - caso 2

const palabras = ['manzana', 'banana', 'hola','bye', 'banana', 'bye', 'bye'];
const palabraRepedidas = palabras.reduce((acumulador, currentValue) =>{
    if (acumulador[currentValue]) {
        acumulador[currentValue] ++ ;
    }else{
        acumulador[currentValue] = 1; 
    }
    return acumulador;
},{});

console.log(palabraRepedidas);
