function calcular() {
    const n1 = document.getElementById("nom1").value;
    const e1 = parseFloat(document.getElementById("num1").value);
    const n2 = document.getElementById("nom2").value;
    const e2 = parseFloat(document.getElementById("num2").value);
    const n3 = document.getElementById("nom3").value;
    const e3 = parseFloat(document.getElementById("num3").value);
    let menorNom = n1;
    let menorEdad = e1;
    if (e2 < menorEdad) {
        menorNom = n2;
        menorEdad = e2;
    }
    if (e3 < menorEdad) {
        menorNom = n3;
        menorEdad = e3;
    }
    document.getElementById("resul").textContent =
        "Persona de menor edad:\nNombre: " + menorNom + "\nEdad: " + menorEdad;
}
