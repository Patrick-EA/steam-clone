// Catálogo dinámico con filtro por género y contador en vivo

const videojuegos = [
    {
        titulo: "Starfield: Edición Galáctica",
        categoria: "RPG",
        genero: "RPG · Exploración Espacial",
        precio: "S/ 189.90 (Oferta -20%)",
        imagen: "imagenes/juego1.jpg"
    },
    {
        titulo: "Forza Motorsport GT",
        categoria: "Simulación",
        genero: "Simulación · Carreras",
        precio: "S/ 149.90 (Oferta -30%)",
        imagen: "imagenes/juego2.jpg"
    },
    {
        titulo: "Ori and the Will of the Wisps",
        categoria: "Aventura",
        genero: "Aventura · Plataformas",
        precio: "S/ 59.90 (Oferta -50%)",
        imagen: "imagenes/juego3.jpg"
    },
    {
        titulo: "S.T.A.L.K.E.R. 2",
        categoria: "Acción",
        genero: "Acción · Supervivencia",
        precio: "S/ 199.90 (Oferta -15%)",
        imagen: "imagenes/juego4.jpg"
    }
];

let cantidadSeleccionada = 0;

function actualizarContador(tituloJuego) {
    cantidadSeleccionada++;
    const marcador = document.querySelector("#contador-carrito");
    if (marcador) {
        marcador.textContent = "🛒 Juegos seleccionados: " + cantidadSeleccionada + " (Último: " + tituloJuego + ")";
    }
}

function crearTarjeta(videojuego) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta-videojuego");

    const imagen = document.createElement("img");
    imagen.src = videojuego.imagen;
    imagen.alt = "Carátula de " + videojuego.titulo;

    const titulo = document.createElement("h3");
    titulo.textContent = videojuego.titulo;

    const genero = document.createElement("p");
    genero.textContent = "Género: " + videojuego.genero;

    const precio = document.createElement("p");
    precio.textContent = "Precio: " + videojuego.precio;

    const botonAgregar = document.createElement("button");
    botonAgregar.type = "button";
    botonAgregar.textContent = "Añadir al carrito";
    botonAgregar.addEventListener("click", function () {
        actualizarContador(videojuego.titulo);
    });

    tarjeta.append(imagen, titulo, genero, precio, botonAgregar);
    return tarjeta;
}

function mostrarCatalogo(generoSeleccionado) {
    const contenedorCatalogo = document.querySelector("#contenedor-catalogo");
    if (!contenedorCatalogo) return;

    contenedorCatalogo.innerHTML = "";

    for (const videojuego of videojuegos) {
        if (generoSeleccionado === "Todos" || videojuego.categoria === generoSeleccionado) {
            const tarjeta = crearTarjeta(videojuego);
            contenedorCatalogo.append(tarjeta);
        }
    }
}

function iniciarCatalogo() {
    mostrarCatalogo("Todos");

    const selectorGenero = document.querySelector("#filtro-genero");
    if (selectorGenero) {
        selectorGenero.addEventListener("change", function (evento) {
            mostrarCatalogo(evento.target.value);
        });
    }
}

document.addEventListener("DOMContentLoaded", iniciarCatalogo);
