function inicio() {
    let numero = prompt("Digite um número inteiro positivo:");
    let n = Number(numero);
    let divisores = 0;
    
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            divisores = divisores + 1;
        }
    }
    
    if (divisores === 2) {
        console.log("Primo");
    } else {
        console.log("Não Primo");
    }
}

inicio();