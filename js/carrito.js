const botonDescuento = document.querySelector("#boton-descuento");
const totalCarrito = document.querySelector("#total-carrito");

const subtotal = 399.70;
let descuentoAplicado = false;

function alternarDescuento() {
    if (descuentoAplicado === false) {
        const totalConDescuento = subtotal * 0.90;
        totalCarrito.textContent = "Total a pagar: S/ " + totalConDescuento.toFixed(2) + " (10 % aplicado)";
        botonDescuento.textContent = "Quitar cupón";
        descuentoAplicado = true;
    } else {
        totalCarrito.textContent = "Total a pagar: S/ " + subtotal.toFixed(2);
        botonDescuento.textContent = "Aplicar cupón 10 %";
        descuentoAplicado = false;
    }
}

if (botonDescuento && totalCarrito) {
    botonDescuento.addEventListener("click", alternarDescuento);
}
