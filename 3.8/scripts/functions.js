function calcular() {
    const antiguedad = parseFloat(document.getElementById("num1").value);
    const sueldo = parseFloat(document.getElementById("num2").value);
    let bonoAntiguedad = 0;
    let bonoSueldo = 0;
    if (antiguedad > 2 && antiguedad < 5) {
        bonoAntiguedad = sueldo * 0.20;
    } else if (antiguedad >= 5) {
        bonoAntiguedad = sueldo * 0.30;
    }
    if (sueldo < 1000) {
        bonoSueldo = sueldo * 0.25;
    } else if (sueldo <= 3500) {
        bonoSueldo = sueldo * 0.15;
    } else {
        bonoSueldo = sueldo * 0.10;
    }
    const bono = Math.max(bonoAntiguedad, bonoSueldo);
    document.getElementById("resul").textContent =
        "Bono por antiguedad: $" + bonoAntiguedad.toFixed(2) +
        "\nBono por sueldo: $" + bonoSueldo.toFixed(2) +
        "\nBono asignado (el mayor): $" + bono.toFixed(2);
}
