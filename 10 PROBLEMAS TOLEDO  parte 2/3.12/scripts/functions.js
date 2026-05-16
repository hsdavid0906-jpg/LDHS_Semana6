function calcular() {
    const horas = parseFloat(document.getElementById("num1").value);
    const pagoHora = parseFloat(document.getElementById("num2").value);
    if (horas > 50) {
        document.getElementById("resul").textContent = "No permitido: no se puede trabajar mas de 50 horas.";
        return;
    }
    let sueldo = Math.min(horas, 40) * pagoHora;
    if (horas > 40) {
        sueldo += (Math.min(horas, 45) - 40) * pagoHora * 2;
    }
    if (horas > 45) {
        sueldo += (Math.min(horas, 50) - 45) * pagoHora * 3;
    }
    document.getElementById("resul").textContent = "Sueldo semanal: $" + sueldo.toFixed(2);
}
