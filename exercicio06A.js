function inicio() {
    let numero = prompt("Digite um número inteiro positivo:");
    let n = Number(numero);
    let fatorial = 1;
    
    for (let i = n; i > 1; i--) {
        fatorial = fatorial * i;
    }
    
    console.log("O fatorial é: " + fatorial);
}

inicio();