/*
Estrucutura de datos

key / value

objeto {
    propiedad: valor,
    propiedad: valor,
    propiedad: valor,
    propiedad: valor
    etc..

    metodos()
}

*/

//ejemplo


const persona = {
    nombre: "Juan",
    edad:20,
    direccion: {
        calle:"calle 1a No 18-02",
        ciudad:"Mosquera"
    },
    saludar(){
        console.log(`hola, mi nombre es ${persona.nombre}`);
        
    },
};

console.log(persona);
persona.saludar()


persona.telefono = "311 54 66 357";

console.log(persona.telefono);

persona.despedir = () => {
    console.log(`hasta luego ${persona.nombre}`);
};
persona.despedir();

//borrar objetos

delete persona.telefono;

delete persona.despedir;