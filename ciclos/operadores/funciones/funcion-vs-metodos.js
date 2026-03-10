//Capacidades que tinene las funciones al igual que otros objetos

//1. Pasar funciones como argumentos -> callback

/*function a() {}
function b(a) {}
b(a)

//Retornar funciones

function a() {
    function b(){}    
    return b
}

//asignar funciones a variables -> Expresión de función

const a = function () {}

//Tener propiedades y métodos

function a (){}
const obj = {}
a.call(obj)

//Anidar funciones -> Nested funtions

function a() {
    function b(){
     function c() {
        
     }
     c()   
    }    
    b()
}
a()*/

//Es posible almacenar funciones en objetos?


const rocket ={
    name:'Flacon 9',
    launchMessage: function launchMessage() {
        console.log('fuego');
        
    }
}
rocket.launchMessage()
