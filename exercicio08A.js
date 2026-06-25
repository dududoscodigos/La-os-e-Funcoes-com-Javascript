function inicio() {
    let numero = prompt("Digite um número inteiro positivo (ou 0 para parar):");
    let n = Number(numero);
    
    if (n === 0) {
        return;
    }
    
    let maior = n;
    let menor = n;
    
    while (n !== 0) {
        if (n > maior) {
            maior = n;
        }
        if (n < menor) {
            menor = n;
        }
        numero = prompt("Digite o próximo número inteiro positivo (ou 0 para parar):");
        n = Number(numero);
    }
    
    console.log("Maior número digitado: " + maior);
    console.log("Menor número digitado: " + menor);
}

inicio();