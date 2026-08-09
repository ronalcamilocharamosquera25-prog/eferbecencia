function calcularPrecio(precioUnitario, cantidad) {
  const total = precioUnitario * cantidad;
  return total;
}

function puedeReservar(cantidad) {
  return cantidad > 0;
}

const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", function() {
  const tazasActuales = Number(contadorTazas.textContent);

  if (puedeReservar(tazasActuales)) {
    contadorTazas.textContent = tazasActuales - 1;

    if (Number(contadorTazas.textContent) === 0) {
      botonReservar.textContent = "No hay cupos disponibles";
      botonReservar.disabled = true;
    }

  } else {
    botonReservar.textContent = "Sin cupos";
    botonReservar.disabled = true;
  }
});
  


