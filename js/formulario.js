// Validación completa del formulario de registro

const formularioRegistro = document.querySelector("#formulario-registro");

function mostrarError(campo, mensaje) {
    const contenedor = campo.parentElement;
    let mensajeError = contenedor.querySelector(".error");

    if (!mensajeError) {
        mensajeError = document.createElement("p");
        mensajeError.classList.add("error");
        contenedor.append(mensajeError);
    }

    mensajeError.textContent = mensaje;
}

function limpiarErrores() {
    const mensajesError = formularioRegistro.querySelectorAll(".error");
    for (const mensaje of mensajesError) {
        mensaje.remove();
    }

    const mensajeExito = formularioRegistro.querySelector(".mensaje-exito");
    if (mensajeExito) {
        mensajeExito.remove();
    }
}

function validarFormulario(evento) {
    evento.preventDefault();
    limpiarErrores();

    const nombre = formularioRegistro.querySelector("#nombre");
    const correo = formularioRegistro.querySelector("#correo");
    const contrasena = formularioRegistro.querySelector("#contrasena");
    const fecha = formularioRegistro.querySelector("#fecha");
    const terminos = formularioRegistro.querySelector("#terminos");

    let formularioValido = true;
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nombre.value.trim() === "") {
        mostrarError(nombre, "Ingresa tu nombre completo.");
        formularioValido = false;
    }

    if (correo.value.trim() === "") {
        mostrarError(correo, "Ingresa tu correo electrónico.");
        formularioValido = false;
    } else if (!expresionCorreo.test(correo.value.trim())) {
        mostrarError(correo, "Ingresa un correo electrónico válido.");
        formularioValido = false;
    }

    if (contrasena.value.trim() === "") {
        mostrarError(contrasena, "Ingresa una contraseña.");
        formularioValido = false;
    } else if (contrasena.value.length < 8) {
        mostrarError(contrasena, "La contraseña debe tener al menos 8 caracteres.");
        formularioValido = false;
    }

    if (fecha && fecha.value === "") {
        mostrarError(fecha, "Selecciona tu fecha de nacimiento.");
        formularioValido = false;
    } else if (fecha) {
        const anioNacimiento = new Date(fecha.value).getFullYear();
        if (anioNacimiento > 2012 || anioNacimiento < 1920) {
            mostrarError(fecha, "Ingresa una fecha válida (debes ser mayor de 14 años).");
            formularioValido = false;
        }
    }

    if (terminos && !terminos.checked) {
        mostrarError(terminos, "Debes aceptar los términos y condiciones.");
        formularioValido = false;
    }

    if (formularioValido === true) {
        const mensajeExito = document.createElement("p");
        mensajeExito.classList.add("mensaje-exito");
        mensajeExito.textContent = "¡Bienvenido a Steam Clone, " + nombre.value.trim() + "! Registro validado.";
        formularioRegistro.append(mensajeExito);
        formularioRegistro.reset();
    }
}

if (formularioRegistro) {
    formularioRegistro.addEventListener("submit", validarFormulario);
}
