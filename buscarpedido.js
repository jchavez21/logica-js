const pedidos = [1520, 1873, 1604, 1990, 1755];
const codigoBuscado = 1604;

let estaEnLista = false;
for(const pedido of pedidos){
    if (pedido === codigoBuscado){
        estaEnLista = true;       
    }
}
if (estaEnLista){
    console.log("El pedido " + codigoBuscado + " si esta en la lista");

}else{
    console.log("El pedido " + codigoBuscado + " no esta en la lista");
}