function calcular() {
    const plan = document.getElementById("plan").value.toUpperCase();
    const edad = parseFloat(document.getElementById("num1").value);
    const alcohol = parseFloat(document.getElementById("num2").value) === 1;
    const lentes = parseFloat(document.getElementById("num3").value) === 1;
    const enfermedad = parseFloat(document.getElementById("num4").value) === 1;
    let base = plan === "A" ? 1200 : 950;
    let recargo = 0;
    if (alcohol) recargo += 0.10;
    if (lentes) recargo += 0.05;
    if (enfermedad) recargo += 0.05;
    if (edad > 40) {
        recargo += 0.20;
    } else {
        recargo += 0.10;
    }
    const total = base + base * recargo;
    document.getElementById("resul").textContent =
        "Costo base: $" + base.toFixed(2) +
        "\nRecargos totales: " + (recargo * 100).toFixed(0) + "%" +
        "\nCosto de la poliza: $" + total.toFixed(2);
}
