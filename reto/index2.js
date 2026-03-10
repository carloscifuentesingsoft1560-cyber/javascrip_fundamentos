const usersDatabase = [
    {
      username: "andres",
      password: "123",
    },
    {
      username: "caro",
      password: "456",
    },
    {
      username: "mariana",
      password: "789",
    },
  ];
  
  const usersTimeline = [
    {
      username: "Estefany",
      timeline: "Me encata Javascript!",
    },
    {
      username: "Oscar",
      timeline: "Bebeloper es lo mejor!",
    },
    {
      username: "Mariana",
      timeline: "A mi me gusta mÃ¡s el cafÃ© que el tÃ©",
    },
    {
      username: "Andres",
      timeline: "Yo hoy no quiero trabajar",
    },
  ];

  const username = prompt("Cual es tu usuario");
  const password = prompt("Cual es tu contraseña");

function usuarioExistente(username, password) {
    for (let i = 0; i < usersDatabase.length; i++) {
        if (usersDatabase[i].username === username && 
            usersDatabase[i].password === password
        ){
            return true;
        // console.log("Es correcto");
        // break;
        } 
        return false;
        
        // else{
        // console.log("No existe");
        // }
    }
}

function singIn(username, password) {
    if(usuarioExistente(username,password)){
        alert(`Bienvenido ${username}`);
    }else{
        alert("No existe el usuario o la contraseña");
    }
}

singIn(username,password);