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

function marcarPaginaActual() {
    const ruta = window.location.pathname.split("/").pop() || "index.html";
    const enlaces = document.querySelectorAll("#menu-navegacion a");

    for (const enlace of enlaces) {
        if (enlace.getAttribute("href") === ruta) {
            enlace.classList.add("enlace-activo");
            enlace.setAttribute("aria-current", "page");
        }
    }
}

marcarPaginaActual();
