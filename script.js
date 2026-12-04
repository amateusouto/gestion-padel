
// En primer lugar, pensaba que en que debiamos usar php para desarrollar el sistema de login, pero
// al final, y para no caer en el mismo error que en el proyecto anterior, decidí
// ceñirme uniacmente a usar javascript para hacer el login ya que sería raro que en desarrollo en entorno
// cliente se usara php.

// NF1. ACTV 3. apartado A
// Para empezar, ulitlizamos la función prompt para pedir al usuario los datos. Como dice el enunciado
// empezamos por el nombre.
let nombre = prompt("Introduce tu nombre:");
// y después pedimos el apellido.
let apellido = prompt("Introduce tu apellido:");
// ahora para que estas variables queden en mayuscula, usamos la función toUpperCase() para convertirlas.
// Si el usuario ha introducido un nombre (no es null ni vacío), lo pasamos a mayúsculas
// Además, lo hacemos en un condicional para que si usuario no introduce nada y pulsa cancelar, luego
// en la validación de los datos nos salte al else directamente en forma de error.
if (nombre) {
    nombre = nombre.toUpperCase();
}
// Si el usuario ha introducido un apellido, lo pasamos a mayúsculas
if (apellido) {
    apellido = apellido.toUpperCase();
}
// tambien podíamos haber-lo hecho antes en la misma línea de la declaración de las variables, 
// pero lo he hecho así para que se vea más claro.
    
// Una vez tenemos los datos, comprobamos que no estén vacíos y si no lo están, los guardamos en 
 // sessionStorage y mostramos un mensaje de bienvenida.
if (nombre && apellido) {
    // Guardamos en sessionStorage 
    sessionStorage.setItem("NombreJugador", nombre + " " + apellido);
    // Mostramos el saludo en pantalla
    document.getElementById("mensaje-bienvenida").textContent = "¡Bienvenido/a, " + nombre + " " + apellido + "!";
    // Aqui guardamos en una variable el contenedor principal desde el dom, que estaba oculto en el HTML
    // con la propiedad display: none; y que ahora vamos a mostrarlo en pantalla.
    let contenedorPrincipal = document.getElementById("contenido-principal");
    // Cambiamos su estilo para hacerlo visible en la pantalla
    contenedorPrincipal.style.display = "block";
} else {
    // Si el usuario no ha introducido un nombre o un apellido, mostramos un mensaje de error.
    alert("Error, por favor introduce tu nombre y apellido.");
    //Usamos esta función para recargar la página y que el usuario pueda volver a introducir los datos.
    location.reload()
    }