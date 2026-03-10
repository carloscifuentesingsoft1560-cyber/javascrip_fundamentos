// una clase es como un molde para crear objetos pero como una sintaxis distinda, comensamos con la palabra reservada class y seguido el metodo pero con la letra inicial en mayuscula y se abren corechetes 

//ejemplo

class Persona{
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    }
    //metodos

    saludar(){
        console.log(`Hola mi nombre es ${this.nombre} y tengo ${this.edad} años`);
        
    }
};

//lo anterior es un molde y se debe iniciar con los parametros y el valor
// ejemplo

const persona1 = new Persona("Carlos", 35);

persona1.saludar();
