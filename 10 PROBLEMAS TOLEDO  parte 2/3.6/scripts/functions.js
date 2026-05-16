function calcular() {
    const precio = parseFloat(document.getElementById("num1").value);
    let porcentaje = 0;
    if (precio >= 200) {
        porcentaje = 0.15;
    } else if (precio > 100) {
        porcentaje = 0.12;
    } else {
        porcentaje = 0.10;
    }
    const descuento = precio * porcentaje;
    const costoFinal = precio - descuento;
    document.getElementById("resul").textContent =
        "Descuento (" + (porcentaje * 100) + "%): $" + descuento.toFixed(2) +
        "\nCosto final: $" + costoFinal.toFixed(2);
}
