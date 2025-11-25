// Declaramos uma classe Parquimetro que encapsula toda a lógica relacionada ao cálculo
class Parquimetro {
    // O construtor roda quando criamos "new Parquimetro(valor)"
    constructor(valor) {
        this.valor = valor; // armazena o valor inserido pelo usuário
        // tabela de preços -> cada objeto relaciona preço com tempo em minutos
        // usamos um array para facilitar buscas e possíveis expansões
        this.tabela = [
            { preco: 1.00, tempo: 30 },
            { preco: 1.75, tempo: 60 },
            { preco: 3.00, tempo: 120 }
        ];
    }

    // Método que verifica se o valor é suficiente (>= R$1,00)
    validarValor() {
        return this.valor >= 1.00; // retorna true ou false
    }

    // Método principal: calcula tempo e troco, retorna um objeto com resultado
    calcularTempo() {
        // Se valor insuficiente, retornamos imediatamente com mensagem
        if (!this.validarValor()) {
            return { 
                mensagem: "❌ Valor insuficiente! O mínimo é R$ 1,00.",
                tempo: 0,            // sem tempo
                troco: this.valor    // devolvemos todo o valor como 'troco'
            };
        }

        /* 
         * Aqui decidimos qual opção da tabela "cabe" no valor inserido.
         * Usamos reduce para encontrar a maior opção cujo preco <= this.valor.
         * reduce itera sobre this.tabela acumulando a melhor opção encontrada.
         */
    // Variável para guardar a melhor opção encontrada.
    // Começa como null porque ainda não escolhemos nada.
    let opcaoEscolhida = null;

    // Percorremos cada item da tabela com um for tradicional
    for (let i = 0; i < this.tabela.length; i++) {

    // Pegamos o item atual (preco e tempo)
    let opcaoAtual = this.tabela[i];

    // Verificamos se o preço cabe dentro do valor que o usuário digitou
    if (opcaoAtual.preco <= this.valor) {

        /*  
            Agora selecionamos a melhor opção possível:
            - Se ainda não escolhemos nenhuma, essa vira a primeira.
            - Se já temos uma escolhida, comparamos os preços:
              queremos SEMPRE a maior opção que cabe no valor.
        */
        if (opcaoEscolhida === null || opcaoAtual.preco > opcaoEscolhida.preco) {
            opcaoEscolhida = opcaoAtual; // atualiza a melhor opção encontrada
        }
    }
}

        // troco = valor inserido menos preço da opção escolhida
        // toFixed(2) formata para 2 casas decimais (string)
        let troco = (this.valor - opcaoEscolhida.preco).toFixed(2);

        // Retornamos um objeto com mensagem, tempo e troco
        return {
            mensagem: "✔️ Tempo calculado com sucesso!",
            tempo: opcaoEscolhida.tempo,
            troco: troco
        };
    }
}

/* 
 * Função global chamada pelo onclick do botão no HTML.
 * Ela lê o input, cria a instância Parquimetro e atualiza o DOM.
 */
function calcular() {

    // Lê o valor do input como string
    let valorDigitado = document.getElementById("valor").value;

    // Converte formato BR --> US (3,50 → 3.50)
    valorDigitado = valorDigitado.replace(",", ".");

    // Converte para número real
    const inputValor = parseFloat(valorDigitado);

    const resultado = document.getElementById("resultado");

    // Validação de número inválido
    if (isNaN(inputValor) || inputValor <= 0) {
        resultado.innerHTML = "⚠️ Por favor, digite um valor válido!";
        return;
    }

    // Cria o objeto Parquimetro
    const parquimetro = new Parquimetro(inputValor);

    // Executa cálculo
    const calculo = parquimetro.calcularTempo();

    // Exibe o resultado
    resultado.innerHTML = `
        ${calculo.mensagem}<br>
        ⏱️ Tempo: <strong>${calculo.tempo} minutos</strong><br>
        💰 Troco: <strong>R$ ${calculo.troco}</strong>
    `;
}