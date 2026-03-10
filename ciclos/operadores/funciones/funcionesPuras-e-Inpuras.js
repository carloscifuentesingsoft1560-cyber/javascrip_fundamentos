//FUNCIONES PURAS

//seria una funcion inpura si 
// side effects (efectos secundarios)
//1. modificar variables globales
//2. modificar párametros
//3. solicitudes http
//4. imprimir mensajes en pantalla o en consola
//5. manipulacion del DOM
//6. obtener la hora actual

function suma(a , b){
    return a + b
}

//FUNCIONES IMURAS

function suma(a , b){
    console.log('A ' + a);
    return a + b
}

let total = 0;

function sumaConEfectosSecundarios(a){  
    //total = total + a es igual que decir:
    total += a
    return total
}

//FUNCION PURA
function cuadrado(x) {
    return x*x
}

//FUNCION PURA
function addTen(y) {
    return y + 10
}

const numero = 5;
const resultado = addTen(cuadrado(numero));
console.log(resultado); 