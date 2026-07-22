const prompt = require('prompt-sync')();

function calcularImovel(metragem, quartos) {
    const m2 = 3000; // Preço fixo por metro quadrado
    let precoFinal = 0;

    // Validação de entrada inválida
    if (isNaN(metragem) || metragem <= 0 || isNaN(quartos) || quartos < 0) {
        console.log("\n⚠️ [ALERTA] Valores inseridos são inválidos.");
        return null;
    }

    // Regra de negócio: máximo 5 quartos
    if (quartos > 5) {
        console.log("\n⚠️ [ALERTA] Não é permitido imóvel com mais de 5 quartos.");
        return null;
    }

    switch (quartos) {
        case 0:
        case 1:
            precoFinal = metragem * m2;
            break;
        case 2:
            precoFinal = metragem * m2 * 1.2; 
            break;
        case 3:
            precoFinal = metragem * m2 * 1.5;
            break;
        case 4:
        case 5:
            precoFinal = metragem * m2 * 2; 
            break;
        default:
            precoFinal = metragem * m2;
    }

    return precoFinal;
}

console.log("--- CALCULADORA DE IMÓVEL ---");
let inputMetragem = prompt('Digite a METRAGEM do imóvel (em m²): ');
let inputQuartos = prompt('Digite o número de QUARTOS: ');

let metragem = parseFloat(inputMetragem);
let quartos = parseInt(inputQuartos);

let preco = calcularImovel(metragem, quartos);

if (preco !== null) {
    console.log("\n=================================");
    console.log(`🏠 Preço de Venda do Imóvel: R$ ${preco.toFixed(2)}`);
    console.log("=================================");
}