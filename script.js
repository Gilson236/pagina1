// ===== CAMBIAR SECCIONES =====
function mostrarSeccion(id) {

    const secciones = document.querySelectorAll('section');

    // Oculta todas
    secciones.forEach(sec => {
        sec.classList.remove('active');
    });

    // Muestra la seleccionada
    const activa = document.getElementById(id);

    if (activa) {
        activa.classList.add('active');

        // Scroll suave hacia arriba
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}


// ===== FORMULARIO =====
function enviarFormulario(event) {

    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const mensaje = document.getElementById('mensajeEnviado');

    // Validación básica
    if (nombre === "") {
        mensaje.innerText = "Por favor escribe tu nombre.";
        mensaje.style.color = "red";
        return;
    }

    // Mensaje bonito
    mensaje.innerText = `✅ Gracias ${nombre}, tu mensaje fue enviado correctamente.`;
    mensaje.style.color = "green";

    // Limpiar formulario
    event.target.reset();
}