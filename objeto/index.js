/*

un obketo es una estructura de datos

debetener key/value

propiedad: valor

objeto {

propiedad: valor,
propiedad: valor,
propiedad: valor
etc...

Metodos: generar interaccion
}
*/

//ejemplo


const persona = {
    nombre: "Jhon",
    edad: 30,
    direccion:{
        calle:"calle 1a No 18-02",
        ciudad: "Mosquera",
    },
    saludar(){
        console.log(`hola mi nombre es ${persona.nombre}`);
        
    }    
};


