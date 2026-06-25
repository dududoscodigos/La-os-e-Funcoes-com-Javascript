function inicio() {
    let pares = 0;
    let impares = 0;
    
    for (let i = 1; i <= 8; i++) {
        let numero = prompt("Digite o " + i + "º número inteiro:");
        let n = Number(numero);
        
        if (n % 2 === 0) {
            pares = pares + 1;
        } else {
            impares = impares + 1;
        }
    }
    
    console.log("Quantidade de números pares: " + pares);
    console.log("Quantidade de números ímpares: " + impares);
}

inicio();