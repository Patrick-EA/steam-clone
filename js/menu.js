// Menú hamburguesa responsivo

const botonMenu = document.querySelector("#boton-menu");
const menuNavegacion = document.querySelector("#menu-navegacion");

function alternarMenu() {
    const menuAbierto = menuNavegacion.classList.toggle("menu-abierto");
    botonMenu.setAttribute("aria-expanded", menuAbierto);
}

if (botonMenu && menuNavegacion) {
    botonMenu.addEventListener("click", alternarMenu);
}
