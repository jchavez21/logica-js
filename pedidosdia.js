const pedidos = [
    { codigo: 1520, cliente: "Ana", valor: 18000, propina: 2000 },
    { codigo: 1873, cliente: "Luis", valor: 32000, propina: 0 },
    { codigo: 1604, cliente: "Marta", valor: 23000, propina: 5000 },
    { codigo: 1990, cliente: "Jorge", valor: 15000, propina: 1000 }
];
let propinas = 0;
for (const pedido of pedidos) {
    console.log(pedido.codigo + " - " + pedido.cliente + " - " + pedido.valor);
    propinas = propinas + pedido.propina;
}
console.log("Propinas: " + propinas);
