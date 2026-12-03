const minutos = [25, 18, 30, 22];

let menorMinutos = minutos[0];
let posicionMenor = 0; 

for (let i = 0; i < minutos.length; i++){

    if (minutos[i] < menorMinutos) {
        menorMinutos = minutos[i];
        posicionMenor = i;
    }
}

console.log("Pedido " + (posicionMenor + 1));