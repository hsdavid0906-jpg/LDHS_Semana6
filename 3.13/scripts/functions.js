function calcular() {
    const alumnos = parseFloat(document.getElementById("num1").value);
    let costo = 0;
    if (alumnos > 100) {
        costo = 20;
    } else if (alumnos >= 50) {
        costo = 35;
    } else if (alumnos >= 20) {
        costo = 40;
    } else {
        costo = 70;
    }
    document.getElementById("resul").textContent =
        "Costo del pasaje por alumno: $" + costo.toFixed(2);
}
