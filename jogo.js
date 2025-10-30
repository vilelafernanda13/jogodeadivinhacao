// Variáveis Globais
let numeroSecreto;
const MAX_TENTATIVAS = 10;
let tentativasRestantes;
let jogoAtivo = true;

// Elementos do DOM
const inputPalpite = document.getElementById('palpite');
const btnChutar = document.getElementById('chutar-btn');
const btnReiniciar = document.getElementById('reiniciar-btn');
const pMensagem = document.getElementById('mensagem');
const pTentativas = document.getElementById('tentativas');

/**
 * Inicia ou reinicia o jogo.
 */
function iniciarJogo() {
    // 1. Gerar um número aleatório entre 1 e 100
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    
    // 2. Definir e inicializar o contador de tentativas
    tentativasRestantes = MAX_TENTATIVAS;
    jogoAtivo = true;

    // Atualizar a interface
    pMensagem.textContent = 'Boa sorte! Digite seu primeiro palpite.';
    pMensagem.style.color = '#333';
    pTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
    inputPalpite.value = '';
    
    // Habilitar/Desabilitar botões e input
    inputPalpite.disabled = false;
    btnChutar.disabled = false;
    btnReiniciar.classList.add('hidden');

    console.log('Número Secreto Gerado:', numeroSecreto); // Apenas para debug
}

/**
 * Lógica executada ao clicar no botão "Chutar".
 */
function checarPalpite() {
    if (!jogoAtivo) {
        pMensagem.textContent = 'O jogo acabou. Clique em Reiniciar para jogar novamente.';
        return;
    }

    // 1. Capturar e converter o valor do input
    const palpiteStr = inputPalpite.value;
    const palpite = parseInt(palpiteStr);

    // 2. Validar se é um número válido (entre 1 e 100)
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        pMensagem.textContent = '❌ Por favor, insira um número válido entre 1 e 100.';
        pMensagem.style.color = 'red';
        return;
    }

    // O palpite é válido, decrementa as tentativas
    tentativasRestantes--;

    // 3. Comparar o palpite com o número secreto
    if (palpite === numeroSecreto) {
        pMensagem.textContent = `🎉 Você acertou! O número secreto era ${numeroSecreto}.`;
        pMensagem.style.color = 'green';
        finalizarJogo(true);
    } else if (tentativasRestantes === 0) {
        pMensagem.textContent = `💔 Você perdeu! O número secreto era ${numeroSecreto}.`;
        pMensagem.style.color = 'red';
        finalizarJogo(false);
    } else if (palpite < numeroSecreto) {
        pMensagem.textContent = '⬆️ O número secreto é maior.';
        pMensagem.style.color = 'orange';
    } else { // palpite > numeroSecreto
        pMensagem.textContent = '⬇️ O número secreto é menor.';
        pMensagem.style.color = 'orange';
    }

    // 4. Exibir tentativas restantes
    pTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Limpar o input para o próximo chute
    inputPalpite.value = '';
    inputPalpite.focus();
}

/**
 * Finaliza o jogo (acerto ou fim das tentativas).
 * @param {boolean} vitoria - Indica se o jogador venceu.
 */
function finalizarJogo(vitoria) {
    jogoAtivo = false;
    inputPalpite.disabled = true;
    btnChutar.disabled = true;
    btnReiniciar.classList.remove('hidden');
    
    if (vitoria) {
        pTentativas.textContent = 'Parabéns!';
    } else {
        pTentativas.textContent = 'Fim das tentativas.';
    }
}

// Configuração dos Listeners de Eventos
btnChutar.addEventListener('click', checarPalpite);
btnReiniciar.addEventListener('click', iniciarJogo);

// Inicia o jogo quando o script é carregado
iniciarJogo();