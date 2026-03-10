/*


Las promesas (Promise())
tiene diferente estados:

el pending(pendiente)
fullfilled
rejected

ahora tiene 2 tipos de callbacks:

resolve
reject

Metodos:
.then() =cuando la promesa se resuelve
cath() = cuando la promesa no se resuelve
*/

const promise = new Promise((resolve, reject) =>{
    setTimeout(()=>{
        let operationSuccessful = true;
        if (operationSuccessful) {
            resolve('La operación se realizó con éxito');
        }else{
            reject('La operación no se realizó con éxito');
        }
    }, 2000);
});
promise
.then((suceessMessage) => {
    console.log(suceessMessage);
})
.catch((errorMessage) => {
    console.log(errorMessage);
    
}); 

