function inicio() {
    let limite = prompt("Digite um número inteiro positivo limite N:");
    let N = Number(limite);
    let soma = 0;
    
    for (let i = 1; i <= N; i++) {
        soma = soma + i;
    }
    
    console.log(soma);
}

inicio();