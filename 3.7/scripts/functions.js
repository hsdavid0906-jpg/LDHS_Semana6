function calcular() {
    const edad = parseFloat(document.getElementById("num1").value);
    const promedio = parseFloat(document.getElementById("num2").value);
    let resultado = "";
    if (edad > 18) {
        if (promedio >= 9) {
            resultado = "Beca mensual: $2000.00";
        } else if (promedio >= 7.5) {
            resultado = "Beca mensual: $1000.00";
        } else if (promedio >= 6.0) {
            resultado = "Beca mensual: $500.00";
        } else {
            resultado = "Carta de invitacion: estudie mas en el proximo ciclo escolar.";
        }
    } else {
        if (promedio >= 9) {
            resultado = "Beca mensual: $3000.00";
        } else if (promedio >= 8) {
            resultado = "Beca mensual: $2000.00";
        } else if (promedio >= 6) {
            resultado = "Beca mensual: $100.00";
        } else {
            resultado = "Carta de invitacion: estudie mas en el proximo ciclo escolar.";
        }
    }
    document.getElementById("resul").textContent = resultado;
}
