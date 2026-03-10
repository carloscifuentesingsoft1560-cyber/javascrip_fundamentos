/*// funcion tradiconal

function almuerzo(proteina, verdura){
    return proteina + verdura
}
almuerzo('pollo','brocoli')

// Arrow function

const almuerzo2 = (proteina, verdura) => {
    return `${proteina} ${verdura}`
}
almuerzo2('carne', 'espinaca')*/

const greeting = function (name) {
    return `Hi, ${name}`
}

//funcion flecha(arrow function) - retorno explicito

const newgreeting = (name) =>{
    return `Hi, ${name}`
}

//funcion flecha (arrow function) - retorno implicito

const newgreetingImplicit = name => `Hi, ${name}`
const newgreetingImplicitConDosParametros = (name, lastname) => `Hi, ${name} ${lastname}`


//Lexical Binding (vinculacion lexica)

const finctionalCharacter ={
    name: 'Juan',
    messageWithTraditionalfunction: function (message) {
        console.log(`${this.name} dice: ${message}`);
        
    },

    messageWithArrowfunction: message =>{
        console.log(`${this.name} dice: ${message}`);
        
    }
}
finctionalCharacter.messageWithTraditionalfunction('un gran poder conlleva a una gran responsabilidad'); 
finctionalCharacter.messageWithArrowfunction('pilas con el doctor octopus'); 