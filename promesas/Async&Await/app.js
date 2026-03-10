/*
Async and Await 
forma de trabajar asincrona
esto devuelve una promesa el resultado es lo mismo

*/
// function fechData() {
//     fetch("https://rickandmortyapi.com/api/character")
//     .then((response)=>response.json())
//     .then((data)=>console.log(data))
//     .catch((errer)=> console.log(errer));
// }

async function fechData() {
    try{
        let response = await fetch("https://rickandmortyapi.com/api/character")
        let data = await response.json()
        console.log(data)
    }catch(errer){
        console.log(errer);
        
    }
}

const urls =[
    "https://rickandmortyapi.com/api/character",
    "https://rickandmortyapi.com/api/location",
    "https://rickandmortyapi.com/api/episode"
];

async function fechNewData() {
    try{
        for await (let url of urls){
            let response = await fetch(url);
            let data = await response.json();
            console.log(data);
            
        }
    }catch(errer){
        console.log(errer);
    
    }
}
