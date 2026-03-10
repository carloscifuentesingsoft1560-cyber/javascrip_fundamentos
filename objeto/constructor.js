// const persona = {
//     nombre: "Carlos",
//     apellido:"Cifuentes",
//     edad: 35
// };

function Persona(nombre, apellido, edad) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
    
};

const persona1 = new Persona("Carlos", "Cifuentes",35);
console.log(persona1);

const persona2 = new Persona("Julie", "Rodrguez",38);
console.log(persona2);


//para agregar una propiedad mas se debe utilizar el metodo prototype
// se hace de la siguiente manera la función constructora ejemplo Persona.prototype.la propiedad = el valor

Persona.prototype.telefono = "3115466357";

persona1.nacionalidad = "Colombiana";

Persona.prototype.saludar = function () {
    console.log(`Hola me llamo ${this.nombre} ${this.apellido}, tengo ${this.edad} años.`);
    
};

persona1.saludar();
persona2.saludar();