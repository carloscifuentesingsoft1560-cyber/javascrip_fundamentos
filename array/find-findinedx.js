// metodos que iteran un array
// metodos que no modifican el array original (inmutabilidadcont)

//find()

const multiplosDeCinco = [5,10,15,20];

const primerNumeroMayorADiez = multiplosDeCinco.find(numero => numero > 10);

console.log(multiplosDeCinco);
console.log(primerNumeroMayorADiez);

// findindex()

const numerosAleatoreos = [6,14,27,56,40];
const indexNumero = numerosAleatoreos.findIndex(numero => numero > 50);

console.log(numerosAleatoreos);
console.log(indexNumero);

