function calcular() {
    const presupuesto = parseFloat(document.getElementById("num1").value);
    const costoKm = parseFloat(document.getElementById("num2").value);
    const destinos = [
        { nombre: "Mexico", km: 750 },
        { nombre: "P.V.", km: 800 },
        { nombre: "Acapulco", km: 1200 },
        { nombre: "Cancun", km: 1800 }
    ];
    let mensaje = "";
    let puedeIr = false;
    destinos.forEach(function (d) {
        const costo = d.km * 2 * costoKm;
        if (presupuesto >= costo) {
            mensaje += "Puede ir a " + d.nombre + " (ida y vuelta: $" + costo.toFixed(2) + ")\n";
            puedeIr = true;
        } else {
            mensaje += "No alcanza para " + d.nombre + " (se necesitan $" + costo.toFixed(2) + ")\n";
        }
    });
    if (!puedeIr) {
        mensaje += "\nDebe quedarse en casa.";
    }
    document.getElementById("resul").textContent = mensaje;
}
