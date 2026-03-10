// ejemplo 1

// const productName ='Smartphone'
// const price = 499
// const brand = 'TechCo' 

// function getProductDetails() {
//     const productName = 'Laptop'
//     const price = 999

//     return `The ${productName} cost ${price} and is form the brand ${brand}`
// }

// console.log(getProductDetails());

// The Laptop cost 999 and is form the brand TechCo


// ejemplo 2

// const productName ='Smartphone'
// const price = 499
// const brand = 'TechCo' 

// function getProductDetails() {
//     const productName = 'Laptop'
//     const price = 999

//     return `The ${productName} cost ${price} and is form the brand ${brand}`
// }

// console.log(`The ${productName} cost ${price} and is form the brand ${brand}`);

// The Smartphone cost 499 and is form the brand TechCo

//ejemplo 3

//scope chain o cadena de alcance
// const userPoints = 150;

// function checkAccess() {
//     if (userPoints < 100) {
//         const message = "Access denied: Insufficient points!";
//         return message
//     }else{
//         const message = "Access granted: Enjoy the premium features!";
//         return message
//     }

// }
// console.log(checkAccess());

// ejemplo 4

const globalVariable = ':)';

function localOne() {
    console.log('GLOBAL 1: ', globalVariable);
    // console.log('LOCAL 1: ', localOne);
    
    function localTwo() {
        const carrot = 'zanahoria';
        console.log('LOCAL 2: ', carrot);  
    }

    function localThree() {
        console.log('LOCAL 3: ', carrot);
        
    }
    localTwo();
    localThree();
}

console.log(localOne());
