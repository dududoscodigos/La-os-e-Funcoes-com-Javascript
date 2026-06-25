function inicio() {
    let numero = prompt("Digite o número de termos K:");
    let K = Number(numero);
    
    let termo1 = 0;
    let termo2 = 1;
    
    for (let i = 1; i <= K; i++) {
        console.log(termo1);
        let proximo = termo1 + termo2;
        termo1 = termo2;
        termo2 = proximo;
    }
}

inicio();