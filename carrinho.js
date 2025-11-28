/**
 * ============================================
 * TECHFORGE - MÓDULO DO CARRINHO
 * Gerenciamento do carrinho com localStorage
 * ============================================
 */

const Carrinho = (function() {
    // Chave para o localStorage
    const STORAGE_KEY = 'techforge_carrinho';
    
    // Estado do carrinho
    let itens = [];
    
    /**
     * Inicializa o carrinho carregando do localStorage
     */
    function inicializar() {
        const carrinhoSalvo = localStorage.getItem(STORAGE_KEY);
        
        if (carrinhoSalvo) {
            try {
                itens = JSON.parse(carrinhoSalvo);
            } catch (e) {
                console.error('Erro ao carregar carrinho:', e);
                itens = [];
            }
        }
        
        atualizarUI();
    }
    
    /**
     * Salva o carrinho no localStorage
     */
    function salvar() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
        } catch (e) {
            console.error('Erro ao salvar carrinho:', e);
        }
    }
    
    /**
     * Adiciona um produto ao carrinho
     * @param {number} produtoId - ID do produto
     * @param {number} quantidade - Quantidade a adicionar
     */
    function adicionar(produtoId, quantidade = 1) {
        const produto = buscarProdutoPorId(produtoId);
        
        if (!produto) {
            mostrarToast('Erro', 'Produto não encontrado', 'erro');
            return false;
        }
        
        // Verifica estoque
        const itemExistente = itens.find(item => item.produtoId === produtoId);
        const quantidadeAtual = itemExistente ? itemExistente.quantidade : 0;
        
        if (quantidadeAtual + quantidade > produto.estoque) {
            mostrarToast('Estoque insuficiente', `Apenas ${produto.estoque} unidades disponíveis`, 'alerta');
            return false;
        }
        
        if (itemExistente) {
            itemExistente.quantidade += quantidade;
        } else {
            itens.push({
                produtoId: produtoId,
                quantidade: quantidade
            });
        }
        
        salvar();
        atualizarUI();
        mostrarToast('Produto adicionado!', produto.nome, 'sucesso');
        
        return true;
    }
    
    /**
     * Remove um produto do carrinho
     * @param {number} produtoId - ID do produto
     */
    function remover(produtoId) {
        const index = itens.findIndex(item => item.produtoId === produtoId);
        
        if (index > -1) {
            itens.splice(index, 1);
            salvar();
            atualizarUI();
            mostrarToast('Produto removido', '', 'info');
        }
    }
    
    /**
     * Atualiza a quantidade de um produto
     * @param {number} produtoId - ID do produto
     * @param {number} quantidade - Nova quantidade
     */
    function atualizarQuantidade(produtoId, quantidade) {
        const produto = buscarProdutoPorId(produtoId);
        const item = itens.find(item => item.produtoId === produtoId);
        
        if (!item || !produto) return;
        
        if (quantidade <= 0) {
            remover(produtoId);
            return;
        }
        
        if (quantidade > produto.estoque) {
            mostrarToast('Estoque insuficiente', `Máximo: ${produto.estoque} unidades`, 'alerta');
            return;
        }
        
        item.quantidade = quantidade;
        salvar();
        atualizarUI();
    }
    
    /**
     * Limpa todo o carrinho
     */
    function limpar() {
        itens = [];
        salvar();
        atualizarUI();
    }
    
    /**
     * Retorna os itens do carrinho com dados completos
     * @returns {array} Itens do carrinho
     */
    function obterItens() {
        return itens.map(item => {
            const produto = buscarProdutoPorId(item.produtoId);
            return {
                ...item,
                produto: produto
            };
        }).filter(item => item.produto);
    }
    
    /**
     * Calcula o total de itens no carrinho
     * @returns {number} Quantidade total
     */
    function obterQuantidadeTotal() {
        return itens.reduce((total, item) => total + item.quantidade, 0);
    }
    
    /**
     * Calcula o subtotal do carrinho
     * @returns {number} Valor do subtotal
     */
    function obterSubtotal() {
        return itens.reduce((total, item) => {
            const produto = buscarProdutoPorId(item.produtoId);
            if (produto) {
                return total + (produto.preco * item.quantidade);
            }
            return total;
        }, 0);
    }
    
    /**
     * Calcula o frete
     * @returns {number} Valor do frete
     */
    function calcularFrete() {
        const subtotal = obterSubtotal();
        // Frete grátis acima de R$ 500
        return subtotal >= 500 ? 0 : 49.90;
    }
    
    /**
     * Calcula o total
     * @returns {number} Valor total
     */
    function obterTotal() {
        return obterSubtotal() + calcularFrete();
    }
    
    /**
     * Atualiza a interface do carrinho
     */
    function atualizarUI() {
        // Atualiza contador no header
        const contador = document.getElementById('carrinhoContador');
        if (contador) {
            const quantidade = obterQuantidadeTotal();
            contador.textContent = quantidade;
            contador.style.display = quantidade > 0 ? 'flex' : 'none';
        }
        
        // Atualiza conteúdo do carrinho lateral
        const conteudo = document.getElementById('carrinhoConteudo');
        if (conteudo) {
            const itensCompletos = obterItens();
            
            if (itensCompletos.length === 0) {
                conteudo.innerHTML = `
                    <div class="carrinho__vazio">
                        <div class="carrinho__vazio-icone">🛒</div>
                        <p class="carrinho__vazio-texto">Seu carrinho está vazio</p>
                        <a href="produtos.html" class="btn btn-outline">Ver Produtos</a>
                    </div>
                `;
            } else {
                conteudo.innerHTML = itensCompletos.map(item => `
                    <div class="carrinho__item" data-id="${item.produtoId}">
                        <div class="carrinho__item-imagem">
                            <img src="${item.produto.imagem}" alt="${item.produto.nome}">
                        </div>
                        <div class="carrinho__item-info">
                            <h4 class="carrinho__item-titulo">${item.produto.nome}</h4>
                            <p class="carrinho__item-preco">${formatarMoeda(item.produto.preco)}</p>
                            <div class="carrinho__item-quantidade">
                                <button class="carrinho__item-btn" onclick="Carrinho.atualizarQuantidade(${item.produtoId}, ${item.quantidade - 1})">−</button>
                                <span class="carrinho__item-qtd">${item.quantidade}</span>
                                <button class="carrinho__item-btn" onclick="Carrinho.atualizarQuantidade(${item.produtoId}, ${item.quantidade + 1})">+</button>
                            </div>
                        </div>
                        <button class="carrinho__item-remover" onclick="Carrinho.remover(${item.produtoId})" aria-label="Remover item">
                            🗑️
                        </button>
                    </div>
                `).join('');
            }
        }
        
        // Atualiza resumo
        const subtotalEl = document.getElementById('carrinhoSubtotal');
        const freteEl = document.getElementById('carrinhoFrete');
        const totalEl = document.getElementById('carrinhoTotal');
        
        if (subtotalEl) subtotalEl.textContent = formatarMoeda(obterSubtotal());
        if (freteEl) {
            const frete = calcularFrete();
            freteEl.textContent = frete === 0 ? 'Grátis' : formatarMoeda(frete);
            freteEl.style.color = frete === 0 ? 'var(--cor-sucesso)' : '';
        }
        if (totalEl) totalEl.textContent = formatarMoeda(obterTotal());
        
        // Mostra/oculta rodapé do carrinho
        const rodape = document.getElementById('carrinhoRodape');
        if (rodape) {
            rodape.style.display = obterItens().length > 0 ? 'block' : 'none';
        }
    }
    
    // API pública
    return {
        inicializar,
        adicionar,
        remover,
        atualizarQuantidade,
        limpar,
        obterItens,
        obterQuantidadeTotal,
        obterSubtotal,
        obterTotal,
        calcularFrete,
        atualizarUI
    };
})();

// Expõe globalmente
window.Carrinho = Carrinho;
