/*
Requerimientos del reto:

1. El usuario debe poder ingresar su usuario y contraseña
2. EL sistema debe ser capaz de validad el usuario y contraseña ingresados por el usuario existente en la base de datos.
3. Si el usuario y contraseña son correctos, el sistema debe mostrar un mensaje de bienvenida y mostrar el timeline del usuario.
4. Si el usuario y contraseña son incorrectos, el sistema debe mostrar un mensaje de error y no mostrar ningun timeline.

*/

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
  
  const username = prompt("Cual es tu ususario");
  const password = prompt("Cual es tu contraseña");

  function usuarioExistente(username, password) {
        for (let i = 0; i < usersDatabase.length; i++)  {
            if(  
               usersDatabase[i].username === username &&
               usersDatabase[i].password === password
            ){
                return true;
                //  console.log("Es correcto");
                //  break;
            } 
            return false;
            //  else{
            //      console.log("No es correcto");
            // }
        }
        
  }

  function singIn(username, password) {
    if (usuarioExistente(username, password)) {
        alert(`Bienvenido a tu cuenta ${username}`);
        console.log(usersTimeline);
        
        
    }else{
        alert("No existe el usuario o contraseña");
    }
    
  }

  singIn(username, password);
 