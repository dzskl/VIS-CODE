// ================================================
//   CONTROLE FINANCEIRO DONNA CLAUDIA - CORE JS
// ================================================

const App = {
    usuario: null,
    registros: [],

    // Inicialização do Sistema
    init() {
        const salvo = localStorage.getItem('donna_user');
        if (salvo) {
            this.usuario = salvo;
            this.registros = JSON.parse(localStorage.getItem(`dados_${salvo}`)) || [];
            // Se já está logado, entra direto sem animação
            document.getElementById('login').style.display = 'none';
            this.mostrarDashboard(true); 
        }
        this.configurarAtalhos();
    },

    configurarAtalhos() {
        document.getElementById('usuario').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.login();
        });
        // Outros atalhos permanecem iguais...
    },

    // --- SISTEMA DE LOGIN COM EFEITO ---
    login() {
        const nome = document.getElementById('usuario').value.trim();
        const loginCard = document.getElementById('login-card'); // Certifique-se que o id do container de login seja este
        const btnLogin = document.querySelector('#login button');

        if (!nome) {
            alert("Por favor, digite seu nome para acessar.");
            return;
        }

        // 1. Adiciona estado de carregamento no botão
        btnLogin.classList.add('loading');
        btnLogin.innerText = ""; // Limpa o texto para o spinner aparecer

        // 2. Simula um pequeno processamento para a animação brilhar
        setTimeout(() => {
            this.usuario = nome;
            localStorage.setItem('donna_user', nome);
            this.registros = JSON.parse(localStorage.getItem(`dados_${nome}`)) || [];

            // 3. Aplica a classe de animação que criamos no CSS
            loginCard.classList.add('login-success');

            // 4. Espera a animação de saída terminar (600ms) para mostrar o dashboard
            setTimeout(() => {
                this.mostrarDashboard();
            }, 600);

        }, 800);
    },

    // Transição de Telas
    mostrarDashboard(direto = false) {
        const loginTela = document.getElementById('login');
        const dashboard = document.getElementById('app');

        if (direto) {
            loginTela.classList.add('hidden');
            dashboard.style.display = 'block';
        } else {
            // Esconde suavemente e mostra o próximo
            loginTela.classList.add('hidden');
            dashboard.style.display = 'block';
            dashboard.style.animation = 'fadeIn 0.8s forwards';
        }

        document.getElementById('msg-boas-vindas').innerText = `Bem-vinda, ${this.usuario}!`;
        this.atualizarUI();
    },

    // ... (restante das funções: adicionar, deletar, salvar, atualizarUI permanecem as mesmas)
};

document.addEventListener('DOMContentLoaded', () => App.init());