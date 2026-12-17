// Función principal que ejecuta todas las validaciones del formulario.
// Si alguna falla, se muestra un aviso y no se envía el formulario. Si todas son correctas, se pide confirmación al usuario.
function validarFormulario(){
    let nombre = validarNombre();
    let primerApellido = validarPrimerApellido();
    let segundoApellido = validarSegundoApellido();
    let fechaNacimiento = validarFechaNacimiento();
    let numeroDocumento = validarNumeroDocumento();
    let contraseña = validarContraseña();
    let contraseñaRepetida = validarContraseñaRepetida();
    let correoElectronico = validarCorreoElectronico();
    let correoElectronicoRepetido = validarCorreoElectronicoRepetido();
    let numeroSoporte = validarNumeroSoporte();
    let telefono = validarTelefono();
    let declararDatos = validarDeclararDatos();
    let consentimiento = validarConsentimiento();

    // Comprueba que todas las validaciones sean correctas.
    let formularioValido = nombre && primerApellido && segundoApellido && fechaNacimiento && numeroDocumento && contraseña && contraseñaRepetida && correoElectronico && correoElectronicoRepetido && numeroSoporte && telefono && declararDatos && consentimiento;

    if (!formularioValido){
        alert("Tienes campos que no son correctos, ¡revísalos!");
        return false;
    }

    // Pide al usuario que confirme el envío del formulario.
    if (confirm("¿Estás seguro de que desea enviar el formulario?")) {
        alert("El formulario se ha enviado correctamente.");
        return true;
    } else {
        return false;
    }
    
}

/*DATOS DEL USUARIO*/

// Comprueba que el nombre no esté vacío y que solo contenga letras y espacios entre palabras.
function validarNombre(){
    let nombre = document.getElementById("nombre").value.trim();
    let regexNombre = /^[A-Za-zÁÉÍÓÚÑáéíóúñ]+( [A-Za-zÁÉÍÓÚÑáéíóúñ]+)*$/;
    let errorNombre = document.getElementById("errorNombre");

    if(nombre === ""){
        errorNombre.textContent = "✖ Debe rellenar el campo 'Nombre'.";
        errorNombre.style.color = "#D32F2F";
        return false;
    }
    if(regexNombre.test(nombre)){
        errorNombre.textContent = "✓";
        errorNombre.style.color = "#2E7D32";
        return true;
    } else {
        errorNombre.textContent = "✖ El nombre solo puede contener letras y un único espacio entre palabras.";
        errorNombre.style.color = "#D32F2F";
        return false;
    }
}

// Comprueba que el primer apellido esté rellenado y tenga un formato correcto.
function validarPrimerApellido(){
    let primerApellido = document.getElementById("primerApellido").value.trim();
    let regexPrimerApellido = /^[A-Za-zÁÉÍÓÚÑáéíóúñ]+( [A-Za-zÁÉÍÓÚÑáéíóúñ]+)*$/;
    let errorPrimerApellido = document.getElementById("errorPrimerApellido");
    if(primerApellido === ""){
        errorPrimerApellido.textContent = "✖ Debe rellenar el campo 'Primer apellido'.";
        errorPrimerApellido.style.color = "#D32F2F";
        return false;
    }
    if(regexPrimerApellido.test(primerApellido)){
        errorPrimerApellido.textContent = "✓";
        errorPrimerApellido.style.color = "#2E7D32";
        return true;
    } else {
        errorPrimerApellido.textContent = "✖ El primer apellido solo puede contener letras y un único espacio entre palabras.";
        errorPrimerApellido.style.color = "#D32F2F";
        return false;
    }
}

// Comprueba que el segundo apellido esté rellenado y tenga un formato correcto.
function validarSegundoApellido(){
    let segundoApellido = document.getElementById("segundoApellido").value.trim();
    let regexSegundoApellido = /^[A-Za-zÁÉÍÓÚÑáéíóúñ]+( [A-Za-zÁÉÍÓÚÑáéíóúñ]+)*$/;
    let errorSegundoApellido = document.getElementById("errorSegundoApellido");

    if(segundoApellido === ""){
        errorSegundoApellido.textContent = "✖ Debe rellenar el campo 'Segundo apellido'.";
        errorSegundoApellido.style.color = "#D32F2F";
        return false;
    }
    if(regexSegundoApellido.test(segundoApellido)){
        errorSegundoApellido.textContent = "✓";
        errorSegundoApellido.style.color = "#2E7D32";
        return true;
    } else {
        errorSegundoApellido.textContent = "✖ El segundo apellido solo puede contener letras y un único espacio entre palabras.";
        errorSegundoApellido.style.color = "#D32F2F";
        return false;
    }
}

// Comprueba que la fecha de nacimiento sea válida, que no sea una fecha futura a la actual y que el usuario sea mayor de edad.
function validarFechaNacimiento(){
    let nacimiento = document.getElementById("fechaNacimiento").value;
    let errorFechaNacimiento = document.getElementById("errorFechaNacimiento");
    
    if(nacimiento === ""){
        errorFechaNacimiento.textContent = "✖ Debe rellenar el campo 'Fecha de nacimiento'.";
        errorFechaNacimiento.style.color = "#D32F2F";
        return false;
    }

    let fechaNacimiento = new Date(nacimiento);
    let fechaActual = new Date();
    let edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    let mes = fechaActual.getMonth() - fechaNacimiento.getMonth();
    let regexFechaNacimiento = /^\d{4}-\d{2}-\d{2}$/;

    if(regexFechaNacimiento.test(nacimiento)){
        // Comprueba que la fecha introducida no sea posterior al día actual.
        if (fechaNacimiento > fechaActual){
            errorFechaNacimiento.textContent = "✖ La fecha de nacimiento no puede ser futura a la actual.";
            errorFechaNacimiento.style.color = "#D32F2F";
            return false;
        }

        // Ajusta la edad teniendo en cuenta si el usuario ya ha cumplido años este año.
        if(mes < 0 || (mes === 0 && fechaActual.getDate() < fechaNacimiento.getDate())){
            edad = edad - 1;
        }

        if(edad < 18){
            errorFechaNacimiento.textContent = "✖ Debe ser mayor de edad.";
            errorFechaNacimiento.style.color = "#D32F2F";
            return false;
        } else {
            errorFechaNacimiento.textContent = "✓";
            errorFechaNacimiento.style.color = "#2E7D32";
            return true;
        }
    } else {
        errorFechaNacimiento.textContent = "✖ El formato del campo 'fecha de nacimiento' no es correcto, el formato debe ser dd/mm/aaaa.";
        errorFechaNacimiento.style.color = "#D32F2F";
        return false;
    }
}


// Cambia el ejemplo del número de documento (placeholder) según el tipo seleccionado por el usuario.
document.getElementById("tipoDocumento").addEventListener("change", function(){
    let tipoDocumento = document.getElementById("tipoDocumento").value;
    let numeroDocumento = document.getElementById("numeroDocumento");
    
    if(tipoDocumento === "DNI"){
        numeroDocumento.placeholder = "12345678A";
    } else if(tipoDocumento === "NIE"){
        numeroDocumento.placeholder= "X1234567A";
    } else if(tipoDocumento === "Pasaporte"){
        numeroDocumento.placeholder = "ABC123456";
    }
})

// Comprueba que el número de documento tenga el formato correspondiente al tipo seleccionado (DNI, NIE o Pasaporte)
// y que la letra de control del DNI o del NIE sea correcta mediante su cálculo.
function validarNumeroDocumento(){
    let numeroDocumento = document.getElementById("numeroDocumento").value.toUpperCase().trim();
    let tipoDocumento = document.getElementById("tipoDocumento").value;
    let errorNumeroDocumento = document.getElementById("errorNumeroDocumento");

    let regexDNI = /^[0-9]{8}[A-Z]$/;
    let regexNIE = /^[XYZ][0-9]{7}[A-Z]$/;
    let regexPasaporte = /^[A-Za-z0-9]{5,20}$/;

    if(numeroDocumento === ""){
        errorNumeroDocumento.textContent = "✖ Debe rellenar el campo 'Número de documento'.";
        errorNumeroDocumento.style.color = "#D32F2F";
        return false;
    }

    if(tipoDocumento === "DNI" && regexDNI.test(numeroDocumento)){
        let letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        let numero = parseInt(numeroDocumento.substring(0, 8));
        let letraCorrecta = letras[numero % 23];

        if(numeroDocumento.charAt(8) === letraCorrecta){
            errorNumeroDocumento.textContent = "✓";
            errorNumeroDocumento.style.color = "#2E7D32";
            return true;
        } else {
            errorNumeroDocumento.textContent = "✖ La letra del DNI no es correcta.";
            errorNumeroDocumento.style.color = "#D32F2F";
            return false;
        }

    } else if(tipoDocumento === "NIE"){

        if(!/^[XYZ]/.test(numeroDocumento)){
            errorNumeroDocumento.textContent = "✖ La letra inicial del NIE debe ser X, Y o Z.";
            errorNumeroDocumento.style.color = "#D32F2F";
            return false;
        }

        if(!regexNIE.test(numeroDocumento)){
        errorNumeroDocumento.textContent = "✖ El NIE debe tener una letra inicial, 7 números y una letra de control.";
        errorNumeroDocumento.style.color = "#D32F2F";
        return false;
        }

        let letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        let numeroNIE = numeroDocumento.substring(0, 1).replace("X", "0").replace("Y", "1").replace("Z", "2") + numeroDocumento.substring(1, 8);
        let letraCorrecta = letras[parseInt(numeroNIE) % 23];

        if(numeroDocumento.charAt(8) === letraCorrecta){
            errorNumeroDocumento.textContent = "✓";
            errorNumeroDocumento.style.color = "#2E7D32";
            return true;
        } else {
            errorNumeroDocumento.textContent = "✖ La letra de control del NIE no es correcta.";
            errorNumeroDocumento.style.color = "#D32F2F";
            return false;
        }

    } else if(tipoDocumento === "Pasaporte"){

        if(regexPasaporte.test(numeroDocumento)){
            errorNumeroDocumento.textContent = "✓";
            errorNumeroDocumento.style.color = "#2E7D32";
            return true;
        } else {
            errorNumeroDocumento.textContent = "✖ Introduce un pasaporte válido (entre 5 y 20 caracteres alfanuméricos).";
            errorNumeroDocumento.style.color = "#D32F2F";
            return false;
        }

    } else if(tipoDocumento === "DNI") {
        errorNumeroDocumento.textContent = "✖ El DNI debe tener 8 números y una letra.";
        errorNumeroDocumento.style.color = "#D32F2F";
        return false;
    }
}

// Comprueba que la contraseña cumpla los requisitos de longitud y caracteres.
function validarContraseña(){
    let contraseña = document.getElementById("contraseña").value;
    let regexContraseña = /^(?=.*[0-9])(?=.*[!@#%^&*])(?=.*[A-Za-z])\S{13,}$/;
    let errorContraseña = document.getElementById("errorContraseña");

    if(contraseña === ""){
        errorContraseña.textContent = "✖ Debe rellenar el campo 'Contraseña'.";
        errorContraseña.style.color = "#D32F2F";
        return false;
    }
    if(regexContraseña.test(contraseña)){
        errorContraseña.textContent = "✓";
        errorContraseña.style.color = "#2E7D32";
        return true;
    } else {
        errorContraseña.textContent = "✖ La contraseña debe tener un mínimo de 13 caracteres e incluir al menos una letra, un número y un símbolo especial (!@#%^&*).";
        errorContraseña.style.color = "#D32F2F";
        return false;
    }
}

// Permite mostrar u ocultar la contraseña al pulsar sobre el icono del ojo (contraseña original).
document.getElementById("ojoContraseña").addEventListener("click", function(){
    let ojoContraseña = document.getElementById("ojoContraseña");
    let contraseña = document.getElementById("contraseña");
    let contraseñaRepetida = document.getElementById("contraseñaRepetida");
    if(contraseña.type === "password"){
        contraseña.type = "text"; 
        ojoContraseña.src="img/ojo-abierto.png";
    } else {
        contraseña.type = "password";
        ojoContraseña.src="img/ojo-cerrado.png";
    }
});

// Comprueba que la contraseña repetida coincida con la introducida anteriormente y si la contraseña original no tiene un formato válido, indica que primero debe corregirse.
function validarContraseñaRepetida(){
    let contraseñaRepetida = document.getElementById("contraseñaRepetida").value;
    let contraseña = document.getElementById("contraseña").value;
    
    let errorContraseñaRepetida = document.getElementById("errorContraseñaRepetida");

    if(contraseñaRepetida === ""){
        errorContraseñaRepetida.textContent = "✖ Debe rellenar el campo 'Repetir contraseña'.";
        errorContraseñaRepetida.style.color = "#D32F2F";
        return false;
    }
    if(contraseñaRepetida === contraseña){
        errorContraseñaRepetida.textContent = "✓";
        errorContraseñaRepetida.style.color = "#2E7D32";
        return true;
    } else {
        errorContraseñaRepetida.textContent = "✖ La contraseña repetida no coincide con la original.";
        errorContraseñaRepetida.style.color = "#D32F2F";
        return false;
    }
}

// Permite mostrar u ocultar la contraseña al pulsar sobre el icono del ojo (contraseña repetida).
document.getElementById("ojoContraseñaRepetida").addEventListener("click", function(){
    let ojoContraseñaRepetida = document.getElementById("ojoContraseñaRepetida");
    let contraseñaRepetida = document.getElementById("contraseñaRepetida");
    if(contraseñaRepetida.type === "password"){
        contraseñaRepetida.type = "text"; 
        ojoContraseñaRepetida.src="img/ojo-abierto.png";
    } else {
        contraseñaRepetida.type = "password";
        ojoContraseñaRepetida.src="img/ojo-cerrado.png";
    }
});

// Comprueba que el número de soporte tenga tres letras seguidas de seis números.
function validarNumeroSoporte(){
    let numeroSoporte = document.getElementById("numeroSoporte").value.trim();
    let regexNumeroSoporte = /^[A-Z]{3}[0-9]{6}$/;
    let errorNumeroSoporte = document.getElementById("errorNumeroSoporte");

    if(numeroSoporte === ""){
        errorNumeroSoporte.textContent = "✖ Debe rellenar el campo 'Número de soporte/IDESP/IXESP'.";
        errorNumeroSoporte.style.color = "#D32F2F";
        return false;
    }
    if(regexNumeroSoporte.test(numeroSoporte)){
        errorNumeroSoporte.textContent = "✓";
        errorNumeroSoporte.style.color = "#2E7D32";
        return true;
    } else {
        errorNumeroSoporte.textContent = "✖ El número de soporte debe tener el formato AAA000000.";
        errorNumeroSoporte.style.color = "#D32F2F";
        return false;
    }
}

// Comprueba que el correo electrónico tenga un formato válido.
function validarCorreoElectronico(){
    let correoElectronico = document.getElementById("correoElectronico").value.trim();
    let regexCorreoElectronico = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let errorCorreoElectronico = document.getElementById("errorCorreoElectronico");

    if(correoElectronico === ""){
        errorCorreoElectronico.textContent = "✖ Debe rellenar el campo 'Correo electrónico'.";
        errorCorreoElectronico.style.color = "#D32F2F";
        return false;
    }
    if(regexCorreoElectronico.test(correoElectronico)){
        errorCorreoElectronico.textContent = "✓";
        errorCorreoElectronico.style.color = "#2E7D32";
        return true;
    } else {
        errorCorreoElectronico.textContent = "✖ La dirección de correo electrónico no tiene un formato correcto.";
        errorCorreoElectronico.style.color = "#D32F2F";
        return false;
    }
}

// Comprueba que el correo electrónico repetido coincida con el correo electrónico original y si el correo electrónico original no tiene un formato válido, indica que primero debe corregirse.
function validarCorreoElectronicoRepetido(){
    let correoElectronicoRepetido = document.getElementById("correoElectronicoRepetido").value.trim();
    let correoElectronico = document.getElementById("correoElectronico").value.trim();
    let regexCorreoElectronico = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let errorCorreoElectronicoRepetido = document.getElementById("errorCorreoElectronicoRepetido");

    if(correoElectronicoRepetido === ""){
        errorCorreoElectronicoRepetido.textContent = "✖ Debe rellenar el campo 'Correo electrónico'.";
        errorCorreoElectronicoRepetido.style.color = "#D32F2F";
        return false;
    }

    // Comprueba que el primer correo tenga un formato correcto antes de compararlos.
    if(!regexCorreoElectronico.test(correoElectronico)){
        errorCorreoElectronicoRepetido.textContent = "✖ Primero debe introducir un correo electrónico válido.";
        errorCorreoElectronicoRepetido.style.color = "#D32F2F";
        return false;
    }
    if(correoElectronicoRepetido === correoElectronico){
        errorCorreoElectronicoRepetido.textContent = "✓";
        errorCorreoElectronicoRepetido.style.color = "#2E7D32";
        return true;
    } else {
        errorCorreoElectronicoRepetido.textContent = "✖ El correo electrónico repetido no coincide con el original.";
        errorCorreoElectronicoRepetido.style.color = "#D32F2F";
        return false;
    }
}

// Comprueba que el teléfono tenga al menos nueve dígitos y comience por un número permitido (6, 7, 8, 9 o +).
function validarTelefono(){
    let telefono = document.getElementById("telefono").value.trim();
    let regexTelefono = /^[6-9+][0-9]{8,}$/;
    let errorTelefono = document.getElementById("errorTelefono");

    if(telefono === ""){
        errorTelefono.textContent = "✖ Debe rellenar el campo 'Teléfono móvil'.";
        errorTelefono.style.color = "#D32F2F";
        return false;
    }
    if(regexTelefono.test(telefono)){
        errorTelefono.textContent = "✓";
        errorTelefono.style.color = "#2E7D32";
        return true;
    } else {
        document.getElementById("errorTelefono").textContent = "✖ El teléfono tiene que tener al menos 9 dígitos, comenzando por 6, 7, 8, 9 o +.";
        errorTelefono.style.color = "#D32F2F";
        return false;
    }
}


/*DECLARACIONES*/

// Comprueba que el usuario haya marcado la casilla donde declara que sus datos son correctos.
function validarDeclararDatos(){
    let declararDatos = document.getElementById("declararDatos").checked;
    let errorDeclararDatos = document.getElementById("errorDeclararDatos");
    if(declararDatos){
        errorDeclararDatos.textContent = "";
        return true;
    } else {
        errorDeclararDatos.textContent = "✖ Debe aceptar la declaración de protección de datos.";
        errorDeclararDatos.style.color = "#D32F2F";
        return false;
    }
}

// Comprueba que el usuario haya aceptado el consentimiento para el tratamiento de sus datos personales.
function validarConsentimiento(){
    let consentimiento = document.getElementById("darConsentimiento").checked;
    let errorDarConsentimiento = document.getElementById("errorDarConsentimiento");
    if(consentimiento){
        errorDarConsentimiento.textContent = "";
        return true;
    } else {
        errorDarConsentimiento.textContent = "✖ Debe dar su consentimiento, al tratamiento de sus datos de carácter personal.";
        errorDarConsentimiento.style.color = "#D32F2F";
        return false;
    }
}