const kilometros = [32, 45, 28, 51, 39, 47];

let totalKilometros = 0;
let jornadasMenos35km = 0;
let menorRecorrido = kilometros[0];
let posicionMenor = 0;

for (let i = 0; i < kilometros.length; i++) {
    totalKilometros = totalKilometros + kilometros[i];

    if (kilometros[i] < 35) {
        jornadasMenos35km = jornadasMenos35km + 1;
    }
    if (kilometros[i] < menorRecorrido ) {
        menorRecorrido = kilometros[i];
        posicionMenor = i;
    }
}

const promedio = totalKilometros / kilometros.length;
console.log(`promedio: ${promedio.toFixed(1)}`);
console.log('jornadas con menos de 35km: ' + jornadasMenos35km);
console.log("Jornada " + (posicionMenor + 1));