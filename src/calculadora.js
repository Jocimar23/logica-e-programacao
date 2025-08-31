function calcularMediaDeDoisNumeros(valor1,valor2){
    // 1.Soma todos os valores
    const resultadoSomaDeDoisValores = somarDoisNumeros(valor1, valor2);

    // 2.Divide pela quantida de numeros passados
    const resultadoDaMediaDeDoisValores = resultadoSomaDeDoisValores / 2;

    // 3.Retornar o Resultado
    return resultadoDaMediaDeDoisValores;
}

module.exports = {
    somarDoisNumeros
}
