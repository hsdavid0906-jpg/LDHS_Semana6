function calcular(){
    let edad=parseFloat(document.getElementById("num1").value);
    let result="";
    if(edad>=18){
        result="Puede votar en las proximas elecciones.";
    }else{
        result="No puede votar. Debe tener al menos 18 anos.";
    }
    document.getElementById("resul").textContent=result;
};
