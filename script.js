// Variáveis globais
let currentLength = 8; // Começa com 8 caracteres (já atende ao requisito mínimo)
const minLength = 1;
const maxLength = 30;

// Elementos DOM
const passwordDisplay = document.getElementById('passwordDisplay');
const lengthValue = document.getElementById('lengthValue');
const decreaseBtn = document.getElementById('decreaseBtn');
const increaseBtn = document.getElementById('increaseBtn');
const generateBtn = document.getElementById('generateBtn');
const warningMessage = document.getElementById('warningMessage');

// Função para atualizar o estado do botão baseado no tamanho atual
function updateButtonState() {
    if (currentLength >= 6) {
        // Ativa o botão
        generateBtn.disabled = false;
        warningMessage.style.opacity = '0';
        warningMessage.style.display = 'none';
    } else {
        // Desativa o botão
        generateBtn.disabled = true;
        warningMessage.style.opacity = '1';
        warningMessage.style.display = 'block';
    }
}

// Função para atualizar o display do tamanho
function updateLengthDisplay() {
    lengthValue.textContent = currentLength;
    updateButtonState(); // Sempre que o tamanho mudar, atualiza o estado do botão
}

// Função para aumentar o tamanho
function aumentaTamanho() {
    if (currentLength < maxLength) {
        currentLength++;
        updateLengthDisplay();
    }
}

// Função para diminuir o tamanho
function diminuiTamanho() {
    if (currentLength > minLength) {
        currentLength--;
        updateLengthDisplay();
    }
}

// Função para gerar senha aleatória
function gerarSenha(tamanho) {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    let senha = '';
    
    for (let i = 0; i < tamanho; i++) {
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[indiceAleatorio];
    }
    
    return senha;
}

// Função principal para gerar e exibir a senha
function gerarEExibirSenha() {
    // Verificação extra de segurança (embora o botão já esteja desativado quando necessário)
    if (currentLength >= 6) {
        const novaSenha = gerarSenha(currentLength);
        passwordDisplay.textContent = novaSenha;
        
        // Efeito visual de animação
        passwordDisplay.style.transform = 'scale(1.05)';
        setTimeout(() => {
            passwordDisplay.style.transform = 'scale(1)';
        }, 200);
    } else {
        passwordDisplay.textContent = '⚠️ Tamanho inválido! Mínimo 6 caracteres.';
        updateButtonState(); // Garante que o botão está desativado
    }
}

// Adicionar event listeners
decreaseBtn.addEventListener('click', diminuiTamanho);
increaseBtn.addEventListener('click', aumentaTamanho);
generateBtn.addEventListener('click', gerarEExibirSenha);

// Inicialização: Garantir que o botão está no estado correto desde o início
updateButtonState();

// Gerar uma senha inicial (já que o tamanho inicial é 8, que é >= 6)
gerarEExibirSenha();

// Adicionar efeito de hover nos controles (feedback visual adicional)
const buttons = document.querySelectorAll('button');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Feedback adicional quando o botão está desativado
generateBtn.addEventListener('mouseenter', function() {
    if (this.disabled) {
        warningMessage.style.opacity = '1';
        warningMessage.style.transform = 'scale(1.05)';
    }
});

generateBtn.addEventListener('mouseleave', function() {
    if (this.disabled) {
        warningMessage.style.transform = 'scale(1)';
    }
});

// Console log para demonstrar o funcionamento (opcional)
console.log('✅ Aplicação inicializada!');
console.log(`📏 Tamanho inicial: ${currentLength} caracteres`);
console.log(`🔘 Botão gerador está ${generateBtn.disabled ? 'DESATIVADO' : 'ATIVADO'}`);
console.log('🔄 Para testar: altere o tamanho e observe o estado do botão!');