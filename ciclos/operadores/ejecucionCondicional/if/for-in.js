/*

for in -----> objetos

propiedades = visualViewport

se utliza cuando es numerable osea tiene un valor 
Array, string

item

for (variable con objeto){
    codigo
}


*/

const ListaDeCompras ={
    manzana:5,
    pera: 3,
    naranja: 2,
    uva: 1
}

for (fruta in ListaDeCompras){
    console.log(fruta);
    
}

for(fruta in ListaDeCompras){
    console.log(`${fruta} : ${ListaDeCompras[fruta]} `);
    
}

/*for(fruta of ListaDeCompras){
    console.log(fruta);
    
}esto seria un error 
*/