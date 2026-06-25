function inicio() {
    let numero = prompt("Digite um número inteiro para ver a tabuada:");
    let n = Number(numero);
    
    for (let i = 1; i <= 10; i++) {
        console.log(n + " x " + i + " = " + (n * i));
    }
}

inicio();