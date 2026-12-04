// NF1. ACTV 3 - Apartado B.

// 1. Recuperamos el nombre del jugador guardado en sessionStorage de la página anterior
let nombreCompleto = sessionStorage.getItem("NombreJugador");

// Comprobamos si el usuario ha entrado directamente a esta página sin pasar por el login
if (!nombreCompleto) {
    alert("Error: No se ha encontrado ningún usuario registrado. Por favor, identifícate primero.");
    // Redirigimos automáticamente a la página de usuario
    window.location.href = "usuario.html";
} else {
    // Si existe, mostramos el nombre en el span correspondiente del HTML (utilizando la función .texContext)
    document.getElementById("nombre-jugador").textContent = nombreCompleto;
}

//Solicitamos los datos adicionales necesarios para calcular la categoría y liguilla
let edadTexto = prompt("Introduce tu edad:");
let sexo = prompt("Introduce tu sexo (M para Masculino / F para Femenino):");
let rankingTexto = prompt("Introduce tu posición en el ranking:");

// Convertimos los textos numéricos a números enteros para poder operar con ellos (recordemos que prompt 
// devuelve siempre un string)
let edad = parseInt(edadTexto);
let ranking = parseInt(rankingTexto);

//validamos la edad
// Comprobamos si no es un número (isNaN) y lo ponemos menor o igual a 10, o mayor de 50 (no creo que haya 
// nadie mayor de 50 años o menor de 10 años jugando al pádel en un campeonato XD)
if (isNaN(edad) || edad <= 10 || edad > 50) {
    alert("Error: Por favor, introduce una edad válida.");
    location.reload();
}

//validamos el sexo, si tenemos la variable sexo
if (sexo) {
    //lo pasamos a mayusculas para que no tengamos error
    sexo = sexo.toUpperCase();
    //si el resultado no es m o f, hacemos slatar un error
    if (sexo !== "M" && sexo !== "F") {
        //usamos el alert para saltar el error
        alert("Error: Sexo no válido. Introduce 'M' o 'F'.");
        //reiniciamos para que puedan poner bien el parametro
        location.reload();
    }
}

//validamos el ranking
// Comprobamos si no es un número o si es menor de 1 (el ranking empieza al menos en el 1)
if (isNaN(ranking) || ranking < 1) {
    alert("Error: Por favor, introduce una posición de ranking válida (número mayor o igual a 1).");
    location.reload();
}

// Creamos unas variables para almacenar los resultados del cálculo
let liguillaAsignada = "";
let categoriaAsignada = "";

// Asignación de categoria según el Sexo y el Ranking
// Primero determinamos si el sexo es masculino
if (sexo === "M") {
    // Lógica para determinar la liga según la edad, en este caso si la persona tiene menos de 30 años
    if (edad <= 30) {
        //Asignamos en liguillaAsignada que es Senior y masculino
        liguillaAsignada = "liguilla Senior Masculino";
        //En este apartado entran todos por encima del anterior codicion de 30, sin incluir el 30
    } else {
        //Lo mismo que antes, asignamos en liguillaAsignada que es esta vez veteranos y masculino
        liguillaAsignada = "ligilla Veteranos Masculino";
    }
// Aqui hacemos exactamente lo mismo, pero esta vez con femenino
// Como ya nos hemos ocupado anteriormente de validar que siempre este el sexo puesto, ahora podemos poner else sin condición ya que es la única otra opción que hay
} else{
    if (edad <= 30) {
        liguillaAsignada = "liguilla Senior Femenina";
    } else {
        liguillaAsignada = "ligilla Veteranos Femenina";
    }
}

// Si lo es, miramos el nº del ranking
// si esta por debajo de 50, 1º ligilla
if (ranking <= 50) {
     categoriaAsignada = "1ª Categoría";
// aqui podemos poner directamente <= 100 porque si el numero fuera 50 o menos habria saltado la primera condición. Sirve para asignarle la 2ª ligilla 
} else if (ranking <= 100) {
    categoriaAsignada = "2ª Categoría";
}
// aqui asignamos ya la 3º ligilla con else (sin usar condición)
else{
    categoriaAsignada = "3ª Categoría";
}


//Volvemos los resultados calculados al DOM de la página HTML
document.getElementById("edad-jugador").textContent = edad;
document.getElementById("liguilla").textContent = liguillaAsignada;
document.getElementById("categoria").textContent = categoriaAsignada;

//Hacemos visible el contenedor principal que estaba oculto en el HTML
let contenedorPrincipal = document.getElementById("contenido-principal");
contenedorPrincipal.style.display = "flex";