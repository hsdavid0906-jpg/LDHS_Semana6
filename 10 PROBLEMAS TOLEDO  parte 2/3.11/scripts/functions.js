function calcular() {
    const anios = parseFloat(document.getElementById("num1").value);
    let bono = 0;
    if (anios > 5) {
        bono = 1000;
    } else if (anios >= 1) {
        bono = anios * 100;
    }
    document.getElementById("resul").textContent = "Bono por antiguedad: $" + bono.toFixed(2);
}
