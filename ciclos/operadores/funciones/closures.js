/*
Clousure: función qué tiene acceso a variables de un ámbito externo, incluso después de que esta función haya terminado de ejecutarse. 

Ámbito léxico: cada vez que se declara una función, crea su propio ámbito léxico, y puede acceder a las variables dentro de ese ámbito y a las variables en ámbitos superiores.
*/

function outerFuntion() {
    let outerVariable = "I am from outer function";
    function innerFunction() {
        console.log(outerVariable);
        
    }
    return innerFunction
}

const clousureExample = outerFuntion();
clousureExample(); 

function createCounter() {
    let count = 0

    return function () {
        count ++

        console.log(count);
        
    }
}

const counterA = createCounter()
counterA()
counterA()

const counterB = createCounter()
counterB()


function outer() {
    let message = "Hello, "

    function inner(name) {
        console.log(message + name);
        
    }

    return inner

}

const clousureA = outer()
const clousureB = outer()

clousureA("Alice")
clousureA("Bob")