function calcular() {
    const horas = parseFloat(document.getElementById("num1").value);
    const pagoHora = parseFloat(document.getElementById("num2").value);
    let sueldo = 0;
    if (horas <= 40) {
        sueldo = horas * pagoHora;
    } else {
        sueldo = 40 * pagoHora + (horas - 40) * pagoHora * 2;
    }
    document.getElementById("resul").textContent = "Sueldo semanal: $" + sueldo.toFixed(2);
}
