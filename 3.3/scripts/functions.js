function calcular() {
    const costo = parseFloat(document.getElementById("num1").value);
    let regalo = "";
    if (costo <= 10) {
        regalo = "Tarjeta ($10.00 o menos)";
    } else if (costo <= 100) {
        regalo = "Chocolates ($11.00 a $100.00)";
    } else if (costo <= 250) {
        regalo = "Flores ($101.00 a $250.00)";
    } else {
        regalo = "Anillo (mas de $251.00)";
    }
    document.getElementById("resul").textContent = "Puedes comprar: " + regalo;
}
