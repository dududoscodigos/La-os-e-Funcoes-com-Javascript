function inicio() {
    let alfa = 150;
    let beta = 110;
    let anos = 0;
    
    while (beta <= alfa) {
        alfa = alfa + 4;
        beta = beta + 9;
        anos = anos + 1;
    }
    
    console.log("Serão necessários " + anos + " anos para a empresa Beta ultrapassar a Alfa");
}

inicio();