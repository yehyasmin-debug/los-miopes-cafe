// ------------ EFECTOS DE ENTRADA Y SALIDA EN INPUTS ------------
function resaltar(input) {
    input.style.backgroundColor = "#efebe9";
}

function quitarResaltar(input) {
    input.style.backgroundColor = "white";
}

// ------------ MENSAJE AL CAMBIAR BEBIDA ------------
function mostrarMensaje() {
    const bebida = document.getElementById("bebida").value;
    const msg = document.getElementById("mensajeBebida");

    if (bebida !== "") {
        msg.textContent = "Elegiste un delicioso " + bebida + " 😋";
    } else {
        msg.textContent = "";
    }
}

// ------------ VALIDACIÓN DEL FORMULARIO ------------
document.getElementById("pedidoForm").addEventListener("submit", function (e) {
    e.preventDefault(); // DETIENE el envío para validar primero

    let valido = true;

    // Campos
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const bebidaSelect = document.getElementById("bebida");

    // Elementos de error
    const errorNombre = document.getElementById("errorNombre");
    const errorEmail = document.getElementById("errorEmail");
    const errorBebida = document.getElementById("errorBebida");

    // Validar Nombre
    if (nombre.length < 3) {
        errorNombre.classList.remove("d-none");
        valido = false;
    } else {
        errorNombre.classList.add("d-none");
    }

    // Validar Email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        errorEmail.classList.remove("d-none");
        valido = false;
    } else {
        errorEmail.classList.add("d-none");
    }

    // Validar Bebida
    if (bebidaSelect.value === "") {
        errorBebida.classList.remove("d-none");
        valido = false;
    } else {
        errorBebida.classList.add("d-none");
    }

    // SI TODO ESTÁ CORRECTO → REDIRECCIONA
    if (valido) {
        window.location.href = "resultado.html";
    }
});
