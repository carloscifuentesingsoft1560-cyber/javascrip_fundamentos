/*switch (expresión) {
    case valor1:
        // código a ejecutar si la expresión es igual a valor1
        
        break;
    case valor2:
        // código a ejecutar si la expresión es igual a valor2
    default:
        // código a ejecutar si la expresión no coincide con ninguno de los valores anteriores
        break;
}*/

let expresion = "Papayas";

switch (expresion) { // === no se puede hacer por que swith ya lo hace automaticamente
    case "Naranjas":
        console.log("Las naranjas cuestan $20 dorales el kilo");
               
        break;
    case "Manzanas":
        console.log("Las manzanas cuestan $43 dorales el kilo");
    
        break;

    case "Plátanos":
        console.log("Los plátanos cuestan $30 dorales el kilo");
        break;

    case "Mangos":
    case "Papayas":
        console.log("Los mangos y las Papayas cuestan 56 doleres el kilo");
        
        break;
    default:
        console.log(`Lo siento, no contamos con ${expresion}`);  
        
}
console.log("Hay algo más que desees?");
