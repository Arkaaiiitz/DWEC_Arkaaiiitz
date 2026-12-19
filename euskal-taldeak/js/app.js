let titulo = document.getElementById("titulo");
let contador = document.getElementById("contador");
let formulario = document.getElementById("formulario-grupo");
let nombreGrupo = document.getElementById("nombre-grupo");
let estiloGrupo = document.getElementById("estilo-grupo");
let mensaje = document.getElementById("mensaje");
let btnResaltar = document.getElementById("btn-resaltar");
let btnLimpiar = document.getElementById("btn-limpiar");
let listaGrupos = document.getElementById("lista-grupos");

function anadirGrupo(nombre, estilo){
    let li = document.createElement("li");
    li.textContent = nombre + " (" + estilo + ")";
    listaGrupos.appendChild(li);
}

anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Pop");
anadirGrupo("Esne Beltza", "Folk");

contador.textContent = "Total de grupos: 3";

formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    // Aquí va vuestro código
    let nombre = nombreGrupo.value.trim();
    let estilo = estiloGrupo.value;

    if(nombre === ""){
        mensaje.textContent = "Debes escribir un nombre de grupo"
        mensaje.style.color = "red";
    } else {
        anadirGrupo(nombre, estilo);
        nombreGrupo.value = "";

        contador.textContent = "Total de grupos: " + listaGrupos.children.length;

        mensaje.textContent = "Grupo añadido correctamente"
        mensaje.style.color = "green";
    }
    

});

btnResaltar.addEventListener("click", function () {
    // Aquí va vuestro código
    titulo.className = titulo.className === "destacado" ? "" : "destacado";
});

btnLimpiar.addEventListener("click", function () {
    // Aquí va vuestro código
    listaGrupos.innerHTML = "";
    contador.textContent = "Total de grupos: 0";
    mensaje.textContent = "";
});
