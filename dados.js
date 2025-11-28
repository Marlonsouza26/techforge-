/**
 * ============================================
 * TECHFORGE - DADOS DA APLICAÇÃO
 * Base de dados de produtos e categorias
 * ============================================
 */

// ========== CATEGORIAS ==========
const CATEGORIAS = [
    {
        id: 'pc',
        nome: 'PCs Gamer',
        icone: '🖥️',
        quantidade: 24,
        descricao: 'Computadores de alta performance'
    },
    {
        id: 'notebook',
        nome: 'Notebooks',
        icone: '💻',
        quantidade: 18,
        descricao: 'Notebooks gamer e profissionais'
    },
    {
        id: 'monitor',
        nome: 'Monitores',
        icone: '🖵',
        quantidade: 32,
        descricao: 'Monitores de alta taxa de atualização'
    },
    {
        id: 'periferico',
        nome: 'Periféricos',
        icone: '🎮',
        quantidade: 56,
        descricao: 'Teclados, mouses, headsets'
    },
    {
        id: 'componente',
        nome: 'Componentes',
        icone: '⚙️',
        quantidade: 128,
        descricao: 'Placas de vídeo, processadores, memória'
    },
    {
        id: 'cadeira',
        nome: 'Cadeiras',
        icone: '🪑',
        quantidade: 15,
        descricao: 'Cadeiras gamer ergonômicas'
    }
];

// ========== PRODUTOS ==========
const PRODUTOS = [
    // PCs Gamer
    {
        id: 1,
        nome: 'PC Gamer TechForge Titan RTX 4090',
        categoria: 'pc',
        preco: 24999.99,
        precoAntigo: 29999.99,
        parcelas: 12,
        imagem: 'images/pc-1.svg',
        badge: 'Oferta',
        specs: ['RTX 4090', 'i9-14900K', '64GB DDR5', '2TB NVMe'],
        descricao: 'O mais poderoso PC gamer da linha TechForge. Ideal para games em 4K e criação de conteúdo.',
        estoque: 5
    },
    {
        id: 2,
        nome: 'PC Gamer TechForge Storm RTX 4080',
        categoria: 'pc',
        preco: 18499.99,
        precoAntigo: 21999.99,
        parcelas: 12,
        imagem: 'images/pc-2.svg',
        badge: 'Mais Vendido',
        specs: ['RTX 4080', 'i7-14700K', '32GB DDR5', '1TB NVMe'],
        descricao: 'Performance excepcional para gamers exigentes.',
        estoque: 12
    },
    {
        id: 3,
        nome: 'PC Gamer TechForge Thunder RTX 4070',
        categoria: 'pc',
        preco: 11999.99,
        precoAntigo: null,
        parcelas: 12,
        imagem: 'images/pc-3.svg',
        badge: 'Novo',
        specs: ['RTX 4070', 'i5-14600K', '32GB DDR5', '1TB NVMe'],
        descricao: 'Excelente custo-benefício para jogos em 1440p.',
        estoque: 20
    },
    {
        id: 4,
        nome: 'PC Gamer TechForge Bolt RTX 4060',
        categoria: 'pc',
        preco: 7499.99,
        precoAntigo: 8999.99,
        parcelas: 10,
        imagem: 'images/pc-4.svg',
        badge: 'Oferta',
        specs: ['RTX 4060', 'i5-13400F', '16GB DDR4', '512GB NVMe'],
        descricao: 'Entrada perfeita no mundo gamer.',
        estoque: 35
    },

    // Notebooks
    {
        id: 5,
        nome: 'Notebook Gamer ASUS ROG Strix G16',
        categoria: 'notebook',
        preco: 13999.99,
        precoAntigo: 15999.99,
        parcelas: 12,
        imagem: 'images/notebook-1.svg',
        badge: 'Oferta',
        specs: ['RTX 4070', 'i9-13980HX', '16GB', '1TB SSD'],
        descricao: 'Notebook gamer premium com tela 240Hz.',
        estoque: 8
    },
    {
        id: 6,
        nome: 'Notebook Gamer Lenovo Legion 5',
        categoria: 'notebook',
        preco: 8999.99,
        precoAntigo: null,
        parcelas: 12,
        imagem: 'images/notebook-2.svg',
        badge: null,
        specs: ['RTX 4060', 'R7 7745HX', '16GB', '512GB SSD'],
        descricao: 'Design discreto com performance de sobra.',
        estoque: 15
    },
    {
        id: 7,
        nome: 'Notebook Gamer Acer Nitro 5',
        categoria: 'notebook',
        preco: 5499.99,
        precoAntigo: 6299.99,
        parcelas: 10,
        imagem: 'images/notebook-3.svg',
        badge: 'Oferta',
        specs: ['RTX 3050', 'i5-12500H', '8GB', '512GB SSD'],
        descricao: 'Ótimo custo-benefício para jogos casuais.',
        estoque: 22
    },

    // Monitores
    {
        id: 8,
        nome: 'Monitor Samsung Odyssey G9 49"',
        categoria: 'monitor',
        preco: 8999.99,
        precoAntigo: 11999.99,
        parcelas: 12,
        imagem: 'images/monitor-1.svg',
        badge: 'Oferta',
        specs: ['49" Curvo', '240Hz', '1ms', 'DQHD'],
        descricao: 'Monitor ultrawide imersivo para a melhor experiência.',
        estoque: 6
    },
    {
        id: 9,
        nome: 'Monitor LG UltraGear 27" 4K',
        categoria: 'monitor',
        preco: 3499.99,
        precoAntigo: null,
        parcelas: 10,
        imagem: 'images/monitor-2.svg',
        badge: 'Novo',
        specs: ['27" IPS', '144Hz', '1ms', '4K UHD'],
        descricao: 'Cores vibrantes e nitidez impressionante.',
        estoque: 18
    },
    {
        id: 10,
        nome: 'Monitor ASUS TUF Gaming 27" 165Hz',
        categoria: 'monitor',
        preco: 1899.99,
        precoAntigo: 2299.99,
        parcelas: 10,
        imagem: 'images/monitor-3.svg',
        badge: 'Mais Vendido',
        specs: ['27" IPS', '165Hz', '1ms', 'Full HD'],
        descricao: 'Monitor gamer acessível com ótimo desempenho.',
        estoque: 45
    },

    // Periféricos
    {
        id: 11,
        nome: 'Teclado Mecânico Razer Huntsman V3 Pro',
        categoria: 'periferico',
        preco: 1899.99,
        precoAntigo: null,
        parcelas: 6,
        imagem: 'images/teclado-1.svg',
        badge: 'Novo',
        specs: ['Óptico', 'RGB', 'Hot-swap', 'PBT'],
        descricao: 'Switches ópticos para máxima velocidade.',
        estoque: 30
    },
    {
        id: 12,
        nome: 'Mouse Logitech G Pro X Superlight 2',
        categoria: 'periferico',
        preco: 999.99,
        precoAntigo: 1299.99,
        parcelas: 6,
        imagem: 'images/mouse-1.svg',
        badge: 'Oferta',
        specs: ['60g', '32K DPI', 'HERO 2', 'Wireless'],
        descricao: 'O mouse mais leve e preciso do mercado.',
        estoque: 25
    },
    {
        id: 13,
        nome: 'Headset HyperX Cloud III Wireless',
        categoria: 'periferico',
        preco: 899.99,
        precoAntigo: null,
        parcelas: 6,
        imagem: 'images/headset-1.svg',
        badge: null,
        specs: ['Wireless', '7.1', '120h Bateria', 'DTS'],
        descricao: 'Áudio imersivo com conforto excepcional.',
        estoque: 40
    },
    {
        id: 14,
        nome: 'Mousepad Gamer Steelseries QcK 3XL',
        categoria: 'periferico',
        preco: 299.99,
        precoAntigo: 399.99,
        parcelas: 3,
        imagem: 'images/mousepad-1.svg',
        badge: 'Oferta',
        specs: ['1220x610mm', '6mm', 'Tecido', 'RGB'],
        descricao: 'Mousepad gigante para liberdade total.',
        estoque: 60
    },

    // Componentes
    {
        id: 15,
        nome: 'Placa de Vídeo NVIDIA RTX 4090 24GB',
        categoria: 'componente',
        preco: 14999.99,
        precoAntigo: 17999.99,
        parcelas: 12,
        imagem: 'images/gpu-1.svg',
        badge: 'Oferta',
        specs: ['24GB GDDR6X', '2520 MHz', '450W', 'DLSS 3'],
        descricao: 'A placa de vídeo mais poderosa do mundo.',
        estoque: 3
    },
    {
        id: 16,
        nome: 'Processador Intel Core i9-14900K',
        categoria: 'componente',
        preco: 4299.99,
        precoAntigo: null,
        parcelas: 10,
        imagem: 'images/cpu-1.svg',
        badge: 'Novo',
        specs: ['24 Cores', '6.0 GHz', 'LGA 1700', '125W'],
        descricao: 'O processador mais rápido para jogos.',
        estoque: 15
    },
    {
        id: 17,
        nome: 'Memória RAM Corsair Dominator 32GB DDR5',
        categoria: 'componente',
        preco: 1299.99,
        precoAntigo: 1599.99,
        parcelas: 6,
        imagem: 'images/ram-1.svg',
        badge: 'Oferta',
        specs: ['32GB (2x16)', '6000MHz', 'CL30', 'RGB'],
        descricao: 'Memória de alta performance com iluminação RGB.',
        estoque: 28
    },
    {
        id: 18,
        nome: 'SSD Samsung 990 Pro 2TB NVMe',
        categoria: 'componente',
        preco: 1199.99,
        precoAntigo: null,
        parcelas: 6,
        imagem: 'images/ssd-1.svg',
        badge: null,
        specs: ['2TB', '7450 MB/s', 'PCIe 4.0', 'NVMe'],
        descricao: 'Velocidade extrema para seus jogos.',
        estoque: 50
    },

    // Cadeiras
    {
        id: 19,
        nome: 'Cadeira Gamer Secretlab Titan Evo',
        categoria: 'cadeira',
        preco: 3499.99,
        precoAntigo: 3999.99,
        parcelas: 10,
        imagem: 'images/cadeira-1.svg',
        badge: 'Oferta',
        specs: ['Couro PU', '4D Braços', 'Lombar', 'Magnético'],
        descricao: 'A cadeira gamer mais confortável do mercado.',
        estoque: 10
    },
    {
        id: 20,
        nome: 'Cadeira Gamer DXRacer Formula',
        categoria: 'cadeira',
        preco: 1999.99,
        precoAntigo: null,
        parcelas: 8,
        imagem: 'images/cadeira-2.svg',
        badge: null,
        specs: ['Tecido', '3D Braços', 'Reclinável', '150kg'],
        descricao: 'Conforto e estilo para longas sessões.',
        estoque: 18
    }
];

// ========== FUNÇÕES UTILITÁRIAS ==========

/**
 * Formata valor para moeda brasileira
 * @param {number} valor - Valor a ser formatado
 * @returns {string} Valor formatado
 */
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

/**
 * Busca produto por ID
 * @param {number} id - ID do produto
 * @returns {object|undefined} Produto encontrado
 */
function buscarProdutoPorId(id) {
    return PRODUTOS.find(produto => produto.id === parseInt(id));
}

/**
 * Filtra produtos por categoria
 * @param {string} categoria - ID da categoria
 * @returns {array} Produtos filtrados
 */
function filtrarPorCategoria(categoria) {
    if (categoria === 'todos') {
        return PRODUTOS;
    }
    return PRODUTOS.filter(produto => produto.categoria === categoria);
}

/**
 * Ordena produtos
 * @param {array} produtos - Array de produtos
 * @param {string} criterio - Critério de ordenação
 * @returns {array} Produtos ordenados
 */
function ordenarProdutos(produtos, criterio) {
    const produtosOrdenados = [...produtos];
    
    switch (criterio) {
        case 'menor-preco':
            return produtosOrdenados.sort((a, b) => a.preco - b.preco);
        case 'maior-preco':
            return produtosOrdenados.sort((a, b) => b.preco - a.preco);
        case 'nome':
            return produtosOrdenados.sort((a, b) => a.nome.localeCompare(b.nome));
        default:
            return produtosOrdenados;
    }
}

/**
 * Busca produtos por termo
 * @param {string} termo - Termo de busca
 * @returns {array} Produtos encontrados
 */
function buscarProdutos(termo) {
    const termoLower = termo.toLowerCase().trim();
    
    if (!termoLower) {
        return PRODUTOS;
    }
    
    return PRODUTOS.filter(produto => {
        return (
            produto.nome.toLowerCase().includes(termoLower) ||
            produto.categoria.toLowerCase().includes(termoLower) ||
            produto.descricao.toLowerCase().includes(termoLower) ||
            produto.specs.some(spec => spec.toLowerCase().includes(termoLower))
        );
    });
}

/**
 * Obtém produtos em destaque (com badge de oferta)
 * @param {number} limite - Quantidade máxima
 * @returns {array} Produtos em destaque
 */
function obterProdutosDestaque(limite = 8) {
    const destaques = PRODUTOS.filter(produto => produto.badge === 'Oferta' || produto.badge === 'Mais Vendido');
    return destaques.slice(0, limite);
}

// Exporta para uso global
window.CATEGORIAS = CATEGORIAS;
window.PRODUTOS = PRODUTOS;
window.formatarMoeda = formatarMoeda;
window.buscarProdutoPorId = buscarProdutoPorId;
window.filtrarPorCategoria = filtrarPorCategoria;
window.ordenarProdutos = ordenarProdutos;
window.buscarProdutos = buscarProdutos;
window.obterProdutosDestaque = obterProdutosDestaque;
