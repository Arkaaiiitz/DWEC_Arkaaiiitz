let contador = document.getElementById("contador");
let formularioGrupo = document.getElementById("formulario-grupo");
let nombreGrupo = document.getElementById("nombre-grupo");
let estiloGrupo = document.getElementById("estilo-grupo");
let mensaje = document.getElementById("mensaje");
let botonResaltar = document.getElementById("btn-resaltar");
let botonLimpiar = document.getElementById("btn-limpiar");
let listaGrupo = document.getElementById("lista-grupos");

function anadirGrupo(nombre, estilo){
    let li = document.createElement("li");
    li.textContent = nombre + " (" + estilo + ")";
    listaGrupo.appendChild(li);
}

anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Pop");
anadirGrupo("Esne Beltza", "Folk");

contador.textContent = "Total de grupos: 3";
