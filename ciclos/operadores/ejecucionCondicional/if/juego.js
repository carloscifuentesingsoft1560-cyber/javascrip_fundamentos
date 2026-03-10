const numeroSecreto = Math.floor(Math.random() * 10 + 1 );

const numeroJugador = parseInt(prompt("Adivina el número secreto entre el 1 al 10"));

console.log(`El número con el juegas es ${numeroJugador}`);

if (numeroJugador === numeroSecreto) {
    console.log("¡Ganaste, muy bien has asertado!");
  
} else if(numeroJugador < numeroSecreto){
    console.log("El número es demasiado bajo, intenta de nuevo");
    
}else{
    console.log("El número es muy alto, intenta de nuevo");
    
}