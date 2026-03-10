const urls =[
    "https://rickandmortyapi.com/api/character",
    "https://rickandmortyapi.com/api/location",
    "https://rickandmortyapi.com/api/episode",
    "https://pokeapi.co/api/v2/pokemon/ditto"
]

async function fetchDatos() {
    try{
        for await(let url of urls){
            let respuesta = await fetch(url);
            let datos = await respuesta.json();
            console.log(datos);
            
        }
        
    }catch (error){
    console.log("Error, Pendejo: ",error);
       
    } 
}