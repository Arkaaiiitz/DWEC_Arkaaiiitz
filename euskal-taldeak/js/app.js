// Obtener referencias a los elementos principales con getElementById()
let titulo = document.getElementById("titulo");
let contador = document.getElementById("contador");
let formulario = document.getElementById("formulario-grupo");
let nombreGrupo = document.getElementById("nombre-grupo");
let estiloGrupo = document.getElementById("estilo-grupo");
let mensaje = document.getElementById("mensaje");
let btnResaltar = document.getElementById("btn-resaltar");
let btnLimpiar = document.getElementById("btn-limpiar");
let listaGrupos = document.getElementById("lista-grupos");

// Crear la función anadirGrupo(nombre, estilo)
function anadirGrupo(nombre, estilo){
    // Crear un elemento li
    let li = document.createElement("li");
    // Asignar el texto al elemento li
    li.textContent = nombre + " (" + estilo + ")";
    // Añadir el li dentro de lista-grupos con appendChild()
    listaGrupos.appendChild(li);
}

// Cargar tres grupos vascos iniciales
anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Pop");
anadirGrupo("Esne Beltza", "Folk");

// Actualizar el texto del contador
contador.textContent = "Total de grupos: 3";

// Añadir grupos desde el formulario
// Escuchar el evento submit y evitar que se recargue la página
formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    // Aquí va vuestro código
    // Leer el nombre del grupo quitando los espacios y obtener el estilo
    let nombre = nombreGrupo.value.trim();
    let estilo = estiloGrupo.value;

     // Comprobar si el nombre está vacío
    if(nombre === ""){
        mensaje.textContent = "Debes escribir un nombre de grupo";
        mensaje.style.color = "red";
    } else {
        // Añadir el grupo a la lista
        anadirGrupo(nombre, estilo);
        // Limpiar el input
        nombreGrupo.value = "";
        // Actualizar el contador contando los elementos de la lista
        contador.textContent = "Total de grupos: " + listaGrupos.children.length;

        // Mostrar mensaje de confirmación
        mensaje.textContent = "Grupo añadido correctamente";
        mensaje.style.color = "green";
    }
    

});

// Modificar estilos: alternar la clase destacado del título al hacer clic
btnResaltar.addEventListener("click", function () {
    // Aquí va vuestro código
    titulo.className = titulo.className === "destacado" ? "" : "destacado";
});

// Limpiar lista al hacer clic en el botón
btnLimpiar.addEventListener("click", function () {
    // Aquí va vuestro código
    // Vaciar la lista de grupos
    listaGrupos.innerHTML = "";
    // Actualizar el contador a cero
    contador.textContent = "Total de grupos: 0";
    // Limpiar el mensaje
    mensaje.textContent = "";
});
