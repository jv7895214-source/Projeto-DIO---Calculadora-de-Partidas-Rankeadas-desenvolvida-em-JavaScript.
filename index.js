function calcularNivel(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas;
    let nivel;

    if (vitorias < 10) {
        nivel = "ferro";
    } else if (vitorias <=20) {
        nivel = "bronze";
    } else if (vitorias <= 50) {
        nivel = "prata";
    } else if (vitorias <= 80) {
        nivel = "ouro";
    } else if (vitorias <= 90) {
        nivel = "diamante";  
    } else if (vitorias <= 100 ) {
        nivel = "lendario";
    } else { 
         nivel = "imortal";
    }


    return { 
        saldo: saldoVitorias,
        nivel: nivel
    };

}

let resultado = calcularNivel(75,20);
    console.log("O Herói tem de saldo de " + resultado.saldo + " está no nível de " + resultado.nivel);
