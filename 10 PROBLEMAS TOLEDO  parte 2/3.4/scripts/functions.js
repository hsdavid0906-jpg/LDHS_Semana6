function calcular() {
    let horas = parseFloat(document.getElementById("num1").value);
    let cobro = 0;
    if (horas <= 2) {
        cobro = horas * 5;
    } else if (horas <= 5) {
        cobro = 2 * 5 + (horas - 2) * 4;
    } else if (horas <= 10) {
        cobro = 2 * 5 + 3 * 4 + (horas - 5) * 3;
    } else {
        cobro = 2 * 5 + 3 * 4 + 5 * 3 + (horas - 10) * 2;
    }
    document.getElementById("resul").textContent = "Cobro total: $" + cobro.toFixed(2);
}
