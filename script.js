function calcular() {

    const n1 = Number(document.getElementById('n1').value);
    const n2 = Number(document.getElementById('n2').value);
    const operacao = document.getElementById('op').value;
    
    let resultado;

    switch (operacao) {
        case 'SOMA':
            resultado = n1 + n2;
            break;
        case 'SUBTRACAO':
            resultado = n1 - n2;
            break;
        case 'MULTIPLICACAO':
            resultado = n1 * n2;
            break;
        case 'DIVISAO':
            resultado = n1 / n2;
            break;
    }

    document.getElementById('res').innerText = resultado;
}