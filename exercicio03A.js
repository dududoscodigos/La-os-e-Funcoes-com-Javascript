function inicio() {
    let totalGasto = 0;
    
    for (let i = 1; i <= 10; i++) {
        let preco = prompt("Digite o preço do produto " + i + ":");
        totalGasto = totalGasto + Number(preco);
    }
    
    console.log("Valor total gasto na compra: R$ " + totalGasto);
}

inicio();