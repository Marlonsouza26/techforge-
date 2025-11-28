/**
 * ============================================
 * TECHFORGE - MAIN.JS
 * Arquivo principal - Inicialização da aplicação
 * ============================================
 */

// ========== INICIALIZAÇÃO GLOBAL ==========

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 TechForge - Iniciando aplicação...');
    
    // Inicializa o carrinho
    if (typeof Carrinho !== 'undefined') {
        Carrinho.inicializar();
        console.log('✅ Carrinho inicializado');
    }
    
    // Inicializa a UI
    if (typeof UI !== 'undefined') {
        UI.inicializar();
        console.log('✅ UI inicializada');
    }
    
    // Inicializa validação (apenas na página de cadastro)
    if (typeof Validacao !== 'undefined' && document.getElementById('formularioCadastro')) {
        Validacao.inicializar();
        console.log('✅ Validação inicializada');
    }
    
    // Inicializa animações de scroll
    inicializarAnimacoesScroll();
    
    // Inicializa navegação SPA
    inicializarSPA();
    
    console.log('✅ TechForge pronto!');
});

// ========== SISTEMA SPA (Single Page Application) ==========

/**
 * Inicializa navegação SPA básica
 * Permite navegação suave entre seções sem reload
 */
function inicializarSPA() {
    // Intercepta cliques em links internos
    document.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        
        if (!link) return;
        
        const href = link.getAttribute('href');
        
        // Verifica se é um link interno com hash
        if (href && href.startsWith('#') && href.length > 1) {
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Scroll suave até o elemento
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Atualiza URL sem reload
                history.pushState(null, '', href);
                
                // Fecha menu mobile se estiver aberto
                const nav = document.getElementById('navegacao');
                const toggle = document.getElementById('menuToggle');
                if (nav && nav.classList.contains('ativo')) {
                    nav.classList.remove('ativo');
                    toggle.classList.remove('ativo');
                    document.body.style.overflow = '';
                }
            }
        }
    });
    
    // Lida com navegação do histórico (botão voltar/avançar)
    window.addEventListener('popstate', function() {
        const hash = window.location.hash;
        if (hash) {
            const targetElement = document.querySelector(hash);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
    
    // Verifica hash na URL ao carregar
    if (window.location.hash) {
        setTimeout(() => {
            const targetElement = document.querySelector(window.location.hash);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }, 100);
    }
}

// ========== ANIMAÇÕES DE SCROLL ==========

/**
 * Inicializa animações de elementos ao entrar na viewport
 */
function inicializarAnimacoesScroll() {
    // Cria observer para animações
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animado');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observa elementos com classe de animação
    const elementosAnimados = document.querySelectorAll('.animar-scroll');
    elementosAnimados.forEach(el => observer.observe(el));
    
    // Adiciona classes de animação aos cards dinamicamente
    setTimeout(() => {
        const cards = document.querySelectorAll('.produto-card, .categoria-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('fade-in-up');
        });
    }, 100);
}

// ========== UTILITÁRIOS GLOBAIS ==========

/**
 * Debounce - Limita a frequência de execução de uma função
 * @param {Function} func - Função a ser executada
 * @param {number} wait - Tempo de espera em ms
 * @returns {Function} Função com debounce
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle - Limita a execução de uma função a no máximo uma vez por período
 * @param {Function} func - Função a ser executada
 * @param {number} limit - Limite de tempo em ms
 * @returns {Function} Função com throttle
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Formata número para exibição
 * @param {number} numero - Número a formatar
 * @returns {string} Número formatado
 */
function formatarNumero(numero) {
    return numero.toLocaleString('pt-BR');
}

/**
 * Copia texto para a área de transferência
 * @param {string} texto - Texto a copiar
 */
async function copiarParaClipboard(texto) {
    try {
        await navigator.clipboard.writeText(texto);
        mostrarToast('Copiado!', 'Texto copiado para a área de transferência', 'sucesso');
    } catch (err) {
        mostrarToast('Erro', 'Não foi possível copiar o texto', 'erro');
    }
}

// ========== LOADING E ESTADOS ==========

/**
 * Mostra estado de carregamento
 * @param {HTMLElement} container - Container para o loader
 */
function mostrarLoading(container) {
    const loader = document.createElement('div');
    loader.className = 'loading-overlay';
    loader.innerHTML = '<div class="loader"></div>';
    container.appendChild(loader);
}

/**
 * Remove estado de carregamento
 * @param {HTMLElement} container - Container com o loader
 */
function esconderLoading(container) {
    const loader = container.querySelector('.loading-overlay');
    if (loader) {
        loader.remove();
    }
}

// ========== ESTILOS DINÂMICOS ==========

// Adiciona estilos de animação via JavaScript
const estilosAnimacao = document.createElement('style');
estilosAnimacao.textContent = `
    /* Animações de entrada */
    .fade-in-up {
        opacity: 0;
        transform: translateY(30px);
        animation: fadeInUpAnimation 0.6s ease forwards;
    }
    
    @keyframes fadeInUpAnimation {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Loading overlay */
    .loading-overlay {
        position: absolute;
        inset: 0;
        background: rgba(10, 10, 15, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 100;
    }
    
    /* Animação do contador do carrinho */
    .btn-carrinho__contador {
        transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .btn-carrinho__contador.pulse {
        animation: pulseAnimation 0.3s ease;
    }
    
    @keyframes pulseAnimation {
        0% { transform: scale(1); }
        50% { transform: scale(1.3); }
        100% { transform: scale(1); }
    }
    
    /* Hover nos cards */
    .produto-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    }
    
    .categoria-card {
        cursor: pointer;
    }
    
    /* Efeito de click */
    .btn:active {
        transform: scale(0.98);
    }
    
    /* Skeleton loading */
    .skeleton {
        background: linear-gradient(90deg, 
            var(--cor-fundo-card) 25%, 
            var(--cor-fundo-elevado) 50%, 
            var(--cor-fundo-card) 75%
        );
        background-size: 200% 100%;
        animation: skeletonLoading 1.5s infinite;
    }
    
    @keyframes skeletonLoading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
    }
`;
document.head.appendChild(estilosAnimacao);

// ========== EVENT LISTENERS GLOBAIS ==========

// Animação do contador do carrinho quando atualiza
const observerContador = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.type === 'characterData' || mutation.type === 'childList') {
            const contador = document.getElementById('carrinhoContador');
            if (contador) {
                contador.classList.add('pulse');
                setTimeout(() => contador.classList.remove('pulse'), 300);
            }
        }
    });
});

// Observa mudanças no contador do carrinho
document.addEventListener('DOMContentLoaded', () => {
    const contador = document.getElementById('carrinhoContador');
    if (contador) {
        observerContador.observe(contador, { 
            characterData: true, 
            childList: true,
            subtree: true 
        });
    }
});

// Previne zoom em inputs no iOS
document.addEventListener('touchstart', function() {}, { passive: true });

// Log de versão
console.log('%c⚡ TechForge v1.0.0', 'color: #8B5CF6; font-size: 20px; font-weight: bold;');
console.log('%cDesenvolvido para fins acadêmicos', 'color: #94A3B8; font-size: 12px;');
