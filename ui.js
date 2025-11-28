/**
 * ============================================
 * TECHFORGE - MÓDULO DE UI
 * Templates JavaScript e componentes de interface
 * ============================================
 */

const UI = (function() {
    
    // ========== TEMPLATES ==========
    
    /**
     * Template de card de produto
     * @param {object} produto - Dados do produto
     * @returns {string} HTML do card
     */
    function templateProdutoCard(produto) {
        const temDesconto = produto.precoAntigo && produto.precoAntigo > produto.preco;
        const desconto = temDesconto 
            ? Math.round((1 - produto.preco / produto.precoAntigo) * 100)
            : 0;
        
        let badgeClass = '';
        if (produto.badge === 'Oferta') badgeClass = 'produto-card__badge--oferta';
        if (produto.badge === 'Novo') badgeClass = 'produto-card__badge--novo';
        
        return `
            <article class="produto-card" data-id="${produto.id}" data-categoria="${produto.categoria}">
                ${produto.badge ? `<span class="produto-card__badge ${badgeClass}">${produto.badge}</span>` : ''}
                
                <button class="produto-card__favorito" aria-label="Adicionar aos favoritos" onclick="UI.toggleFavorito(this, ${produto.id})">
                    ♡
                </button>
                
                <div class="produto-card__imagem">
                    <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
                </div>
                
                <div class="produto-card__conteudo">
                    <span class="produto-card__categoria">${obterNomeCategoria(produto.categoria)}</span>
                    
                    <h3 class="produto-card__titulo">${produto.nome}</h3>
                    
                    <div class="produto-card__specs">
                        ${produto.specs.slice(0, 3).map(spec => `<span class="produto-card__spec">${spec}</span>`).join('')}
                    </div>
                    
                    <div class="produto-card__preco-wrapper">
                        ${temDesconto ? `<span class="produto-card__preco-antigo">${formatarMoeda(produto.precoAntigo)}</span>` : ''}
                        <span class="produto-card__preco">${formatarMoeda(produto.preco)}</span>
                    </div>
                    
                    <p class="produto-card__parcelas">
                        ou ${produto.parcelas}x de ${formatarMoeda(produto.preco / produto.parcelas)} sem juros
                    </p>
                    
                    <div class="produto-card__acoes">
                        <button class="btn btn-primario btn-sm" onclick="Carrinho.adicionar(${produto.id})">
                            🛒 Comprar
                        </button>
                        <button class="btn btn-secundario btn-sm btn-icon" onclick="UI.verDetalhes(${produto.id})" aria-label="Ver detalhes">
                            👁️
                        </button>
                    </div>
                </div>
            </article>
        `;
    }
    
    /**
     * Template de card de categoria
     * @param {object} categoria - Dados da categoria
     * @returns {string} HTML do card
     */
    function templateCategoriaCard(categoria) {
        return `
            <a href="produtos.html#${categoria.id}" class="categoria-card" data-categoria="${categoria.id}">
                <div class="categoria-card__icone">${categoria.icone}</div>
                <h3 class="categoria-card__titulo">${categoria.nome}</h3>
                <p class="categoria-card__quantidade">${categoria.quantidade} produtos</p>
            </a>
        `;
    }
    
    /**
     * Template de toast/notificação
     * @param {string} titulo - Título do toast
     * @param {string} mensagem - Mensagem do toast
     * @param {string} tipo - Tipo: sucesso, erro, alerta, info
     * @returns {string} HTML do toast
     */
    function templateToast(titulo, mensagem, tipo = 'info') {
        const icones = {
            sucesso: '✅',
            erro: '❌',
            alerta: '⚠️',
            info: 'ℹ️'
        };
        
        return `
            <div class="toast toast--${tipo}" role="alert">
                <span class="toast__icone">${icones[tipo]}</span>
                <div class="toast__conteudo">
                    <p class="toast__titulo">${titulo}</p>
                    ${mensagem ? `<p class="toast__mensagem">${mensagem}</p>` : ''}
                </div>
                <button class="toast__fechar" onclick="this.parentElement.remove()" aria-label="Fechar">✕</button>
            </div>
        `;
    }
    
    // ========== FUNÇÕES DE RENDERIZAÇÃO ==========
    
    /**
     * Renderiza categorias
     */
    function renderizarCategorias() {
        const container = document.getElementById('categoriasGrid');
        if (!container) return;
        
        container.innerHTML = CATEGORIAS.map(cat => templateCategoriaCard(cat)).join('');
    }
    
    /**
     * Renderiza produtos em destaque
     */
    function renderizarProdutosDestaque() {
        const container = document.getElementById('produtosDestaque');
        if (!container) return;
        
        const destaques = obterProdutosDestaque(8);
        container.innerHTML = destaques.map(prod => templateProdutoCard(prod)).join('');
    }
    
    /**
     * Renderiza todos os produtos
     * @param {array} produtos - Array de produtos a renderizar
     */
    function renderizarProdutos(produtos = PRODUTOS) {
        const container = document.getElementById('produtosGrid');
        const vazio = document.getElementById('produtosVazio');
        const contador = document.getElementById('qtdProdutos');
        
        if (!container) return;
        
        if (produtos.length === 0) {
            container.innerHTML = '';
            if (vazio) vazio.style.display = 'block';
        } else {
            container.innerHTML = produtos.map(prod => templateProdutoCard(prod)).join('');
            if (vazio) vazio.style.display = 'none';
        }
        
        if (contador) {
            contador.textContent = produtos.length;
        }
    }
    
    // ========== FUNÇÕES AUXILIARES ==========
    
    /**
     * Obtém nome da categoria pelo ID
     * @param {string} categoriaId - ID da categoria
     * @returns {string} Nome da categoria
     */
    function obterNomeCategoria(categoriaId) {
        const categoria = CATEGORIAS.find(cat => cat.id === categoriaId);
        return categoria ? categoria.nome : categoriaId;
    }
    
    /**
     * Toggle favorito
     * @param {HTMLElement} botao - Botão clicado
     * @param {number} produtoId - ID do produto
     */
    function toggleFavorito(botao, produtoId) {
        botao.classList.toggle('ativo');
        const ehFavorito = botao.classList.contains('ativo');
        
        botao.innerHTML = ehFavorito ? '♥' : '♡';
        
        // Salva no localStorage
        let favoritos = JSON.parse(localStorage.getItem('techforge_favoritos') || '[]');
        
        if (ehFavorito) {
            if (!favoritos.includes(produtoId)) {
                favoritos.push(produtoId);
            }
            mostrarToast('Adicionado aos favoritos', '', 'sucesso');
        } else {
            favoritos = favoritos.filter(id => id !== produtoId);
            mostrarToast('Removido dos favoritos', '', 'info');
        }
        
        localStorage.setItem('techforge_favoritos', JSON.stringify(favoritos));
    }
    
    /**
     * Ver detalhes do produto
     * @param {number} produtoId - ID do produto
     */
    function verDetalhes(produtoId) {
        const produto = buscarProdutoPorId(produtoId);
        if (produto) {
            mostrarToast(produto.nome, produto.descricao, 'info');
        }
    }
    
    /**
     * Carrega favoritos do localStorage
     */
    function carregarFavoritos() {
        const favoritos = JSON.parse(localStorage.getItem('techforge_favoritos') || '[]');
        
        favoritos.forEach(produtoId => {
            const botao = document.querySelector(`.produto-card[data-id="${produtoId}"] .produto-card__favorito`);
            if (botao) {
                botao.classList.add('ativo');
                botao.innerHTML = '♥';
            }
        });
    }
    
    // ========== SISTEMA DE FILTROS ==========
    
    let filtroAtual = 'todos';
    let ordenacaoAtual = 'relevancia';
    let termoBusca = '';
    
    /**
     * Aplica filtros e renderiza produtos
     */
    function aplicarFiltros() {
        let produtos = [...PRODUTOS];
        
        // Filtro por categoria
        if (filtroAtual !== 'todos') {
            produtos = produtos.filter(p => p.categoria === filtroAtual);
        }
        
        // Filtro por busca
        if (termoBusca) {
            produtos = buscarProdutos(termoBusca).filter(p => 
                filtroAtual === 'todos' || p.categoria === filtroAtual
            );
        }
        
        // Ordenação
        produtos = ordenarProdutos(produtos, ordenacaoAtual);
        
        renderizarProdutos(produtos);
    }
    
    /**
     * Inicializa sistema de filtros
     */
    function inicializarFiltros() {
        // Botões de filtro
        const filtros = document.querySelectorAll('.filtro-btn');
        filtros.forEach(btn => {
            btn.addEventListener('click', function() {
                filtros.forEach(b => b.classList.remove('filtro-btn--ativo'));
                this.classList.add('filtro-btn--ativo');
                filtroAtual = this.dataset.filtro;
                aplicarFiltros();
            });
        });
        
        // Select de ordenação
        const selectOrdenar = document.getElementById('ordenar');
        if (selectOrdenar) {
            selectOrdenar.addEventListener('change', function() {
                ordenacaoAtual = this.value;
                aplicarFiltros();
            });
        }
        
        // Campo de busca
        const campoBusca = document.getElementById('buscaInput');
        if (campoBusca) {
            let timeoutBusca;
            campoBusca.addEventListener('input', function() {
                clearTimeout(timeoutBusca);
                timeoutBusca = setTimeout(() => {
                    termoBusca = this.value;
                    aplicarFiltros();
                }, 300);
            });
        }
    }
    
    /**
     * Limpa todos os filtros
     */
    function limparFiltros() {
        filtroAtual = 'todos';
        ordenacaoAtual = 'relevancia';
        termoBusca = '';
        
        // Reseta interface
        const filtros = document.querySelectorAll('.filtro-btn');
        filtros.forEach(btn => {
            btn.classList.toggle('filtro-btn--ativo', btn.dataset.filtro === 'todos');
        });
        
        const selectOrdenar = document.getElementById('ordenar');
        if (selectOrdenar) selectOrdenar.value = 'relevancia';
        
        const campoBusca = document.getElementById('buscaInput');
        if (campoBusca) campoBusca.value = '';
        
        aplicarFiltros();
    }
    
    // ========== CARRINHO LATERAL ==========
    
    /**
     * Abre o carrinho lateral
     */
    function abrirCarrinho() {
        const carrinho = document.getElementById('carrinhoLateral');
        const overlay = document.getElementById('carrinhoOverlay');
        
        if (carrinho) carrinho.classList.add('ativo');
        if (overlay) overlay.classList.add('ativo');
        document.body.style.overflow = 'hidden';
    }
    
    /**
     * Fecha o carrinho lateral
     */
    function fecharCarrinho() {
        const carrinho = document.getElementById('carrinhoLateral');
        const overlay = document.getElementById('carrinhoOverlay');
        
        if (carrinho) carrinho.classList.remove('ativo');
        if (overlay) overlay.classList.remove('ativo');
        document.body.style.overflow = '';
    }
    
    /**
     * Inicializa carrinho lateral
     */
    function inicializarCarrinhoLateral() {
        const btnAbrir = document.getElementById('btnCarrinho');
        const btnFechar = document.getElementById('carrinhoFechar');
        const overlay = document.getElementById('carrinhoOverlay');
        const btnFinalizar = document.getElementById('btnFinalizar');
        
        if (btnAbrir) btnAbrir.addEventListener('click', abrirCarrinho);
        if (btnFechar) btnFechar.addEventListener('click', fecharCarrinho);
        if (overlay) overlay.addEventListener('click', fecharCarrinho);
        
        if (btnFinalizar) {
            btnFinalizar.addEventListener('click', function() {
                if (Carrinho.obterItens().length === 0) {
                    mostrarToast('Carrinho vazio', 'Adicione produtos antes de finalizar', 'alerta');
                    return;
                }
                
                // Simula finalização
                mostrarToast('Redirecionando...', 'Você será levado ao checkout', 'info');
                setTimeout(() => {
                    window.location.href = 'cadastro.html';
                }, 1500);
            });
        }
        
        // Fecha com ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                fecharCarrinho();
            }
        });
    }
    
    // ========== MENU MOBILE ==========
    
    /**
     * Inicializa menu mobile
     */
    function inicializarMenuMobile() {
        const toggle = document.getElementById('menuToggle');
        const nav = document.getElementById('navegacao');
        
        if (toggle && nav) {
            toggle.addEventListener('click', function() {
                this.classList.toggle('ativo');
                nav.classList.toggle('ativo');
                
                const expandido = this.classList.contains('ativo');
                this.setAttribute('aria-expanded', expandido);
                document.body.style.overflow = expandido ? 'hidden' : '';
            });
            
            // Fecha ao clicar em um link
            const links = nav.querySelectorAll('.navegacao__link');
            links.forEach(link => {
                link.addEventListener('click', () => {
                    toggle.classList.remove('ativo');
                    nav.classList.remove('ativo');
                    document.body.style.overflow = '';
                });
            });
        }
    }
    
    // ========== HEADER SCROLL ==========
    
    /**
     * Inicializa comportamento do header no scroll
     */
    function inicializarHeaderScroll() {
        const header = document.getElementById('cabecalho');
        if (!header) return;
        
        let ultimoScroll = 0;
        
        window.addEventListener('scroll', function() {
            const scrollAtual = window.pageYOffset;
            
            if (scrollAtual > 50) {
                header.classList.add('cabecalho--scrolled');
            } else {
                header.classList.remove('cabecalho--scrolled');
            }
            
            ultimoScroll = scrollAtual;
        });
    }
    
    // ========== INICIALIZAÇÃO ==========
    
    /**
     * Inicializa todos os componentes de UI
     */
    function inicializar() {
        // Renderiza componentes
        renderizarCategorias();
        renderizarProdutosDestaque();
        
        // Se estiver na página de produtos, renderiza todos
        if (document.getElementById('produtosGrid')) {
            renderizarProdutos();
            inicializarFiltros();
        }
        
        // Inicializa componentes
        inicializarCarrinhoLateral();
        inicializarMenuMobile();
        inicializarHeaderScroll();
        
        // Carrega favoritos
        setTimeout(carregarFavoritos, 100);
    }
    
    // API pública
    return {
        inicializar,
        renderizarProdutos,
        renderizarCategorias,
        renderizarProdutosDestaque,
        aplicarFiltros,
        limparFiltros,
        abrirCarrinho,
        fecharCarrinho,
        toggleFavorito,
        verDetalhes,
        templateProdutoCard,
        templateCategoriaCard,
        templateToast
    };
})();

// Função global para mostrar toast
function mostrarToast(titulo, mensagem = '', tipo = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toastHTML = UI.templateToast(titulo, mensagem, tipo);
    container.insertAdjacentHTML('beforeend', toastHTML);
    
    // Remove após 4 segundos
    const toast = container.lastElementChild;
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Função global para limpar filtros
function limparFiltros() {
    UI.limparFiltros();
}

// Expõe globalmente
window.UI = UI;
window.mostrarToast = mostrarToast;
