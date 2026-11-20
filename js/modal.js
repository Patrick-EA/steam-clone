// Control de la ventana modal y fichas técnicas de videojuegos

const botonAbrirModal = document.querySelector("#boton-abrir-modal");
const ventanaModal = document.querySelector("#ventana-modal");
const botonCerrarModal = document.querySelector("#boton-cerrar-modal");

const tituloModal = document.querySelector("#titulo-modal");
const generoModal = document.querySelector("#modal-genero");
const descripcionModal = document.querySelector("#modal-descripcion");
const precioModal = document.querySelector("#modal-precio");
const portadasJuegos = document.querySelectorAll(".portada-juego");

function mostrarModal() {
    ventanaModal.classList.add("modal-activo");
    ventanaModal.setAttribute("aria-hidden", "false");
    botonCerrarModal.focus();
}

function abrirPromocionGeneral() {
    tituloModal.textContent = "Ofertas de Temporada Steam Clone";
    generoModal.textContent = "Evento Especial · Todos los géneros";
    descripcionModal.textContent = "Aprovecha descuentos de hasta el 50% en títulos seleccionados. Haz clic en cualquier portada del inicio para ver su ficha completa.";
    precioModal.textContent = "Descuentos activos por tiempo limitado";
    mostrarModal();
}

function abrirFichaJuego(evento) {
    const juego = evento.currentTarget;
    tituloModal.textContent = juego.dataset.titulo;
    generoModal.textContent = "Género: " + juego.dataset.genero;
    descripcionModal.textContent = juego.dataset.descripcion;
    precioModal.textContent = "Oferta: " + juego.dataset.precio;
    mostrarModal();
}

function cerrarModal() {
    if (document.activeElement) {
        document.activeElement.blur();
    }
    ventanaModal.classList.remove("modal-activo");
    ventanaModal.setAttribute("aria-hidden", "true");
}

function cerrarModalFuera(evento) {
    if (evento.target === ventanaModal) {
        cerrarModal();
    }
}

function cerrarModalEscape(evento) {
    if (evento.key === "Escape" && ventanaModal.classList.contains("modal-activo")) {
        cerrarModal();
    }
}

if (ventanaModal && botonCerrarModal) {
    if (botonAbrirModal) {
        botonAbrirModal.addEventListener("click", abrirPromocionGeneral);
    }

    for (const portada of portadasJuegos) {
        portada.addEventListener("click", abrirFichaJuego);
    }

    botonCerrarModal.addEventListener("click", cerrarModal);
    ventanaModal.addEventListener("click", cerrarModalFuera);
    document.addEventListener("keydown", cerrarModalEscape);
}
