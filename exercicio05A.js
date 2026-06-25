function inicio() {
    let nota = prompt("Digite uma nota:");
    let n = Number(nota);
    
    while (n < 0 || n > 10) {
        nota = prompt("Nota inválida! Digite novamente:");
        n = Number(nota);
    }
}

inicio();