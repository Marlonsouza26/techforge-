# ⚡ TechForge - E-Commerce de Hardware Gamer

E-commerce completo de computadores e hardware gamer, desenvolvido como projeto acadêmico para a disciplina de Desenvolvimento Front-end - **Entrega III: Interatividade e Funcionalidades**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📋 Sobre o Projeto

Plataforma de e-commerce completa para venda de hardware gamer, incluindo:

- 🖥️ **PCs Gamer** - Computadores de alta performance
- 💻 **Notebooks** - Notebooks gamer e profissionais
- 🖵 **Monitores** - Monitores de alta taxa de atualização
- 🎮 **Periféricos** - Teclados, mouses, headsets
- ⚙️ **Componentes** - Placas de vídeo, processadores, memória

---

## 🎯 Requisitos Atendidos (Entrega III)

### ✅ Sistema SPA (Single Page Application)
- [x] Navegação fluida entre seções sem reload
- [x] Atualização dinâmica de conteúdo
- [x] Manipulação do histórico do navegador
- [x] Scroll suave para âncoras internas

### ✅ Templates JavaScript
- [x] Sistema de templates para produtos
- [x] Templates para categorias
- [x] Templates para carrinho
- [x] Templates para notificações toast
- [x] Renderização dinâmica de componentes

### ✅ Validação de Formulários
- [x] Validação em tempo real
- [x] Máscaras de entrada (CPF, telefone, CEP)
- [x] Indicador de força de senha
- [x] Mensagens de erro personalizadas
- [x] Feedback visual (sucesso/erro)
- [x] Busca automática de CEP (ViaCEP)

### ✅ Funcionalidades Extras
- [x] Carrinho de compras com localStorage
- [x] Sistema de favoritos
- [x] Filtros e ordenação de produtos
- [x] Busca de produtos
- [x] Notificações toast
- [x] Menu mobile responsivo
- [x] Animações e transições

---

## 📁 Estrutura de Pastas

```
techforge/
├── css/
│   └── style.css          # Sistema de design completo
├── images/
│   ├── hero-pc.svg        # Imagem principal
│   ├── pc-*.svg           # Imagens de PCs
│   ├── notebook-*.svg     # Imagens de notebooks
│   ├── monitor-*.svg      # Imagens de monitores
│   ├── teclado-*.svg      # Imagens de teclados
│   ├── mouse-*.svg        # Imagens de mouses
│   ├── headset-*.svg      # Imagens de headsets
│   ├── gpu-*.svg          # Imagens de placas de vídeo
│   ├── cpu-*.svg          # Imagens de processadores
│   ├── ram-*.svg          # Imagens de memória RAM
│   ├── ssd-*.svg          # Imagens de SSDs
│   └── cadeira-*.svg      # Imagens de cadeiras
├── js/
│   ├── dados.js           # Base de dados de produtos
│   ├── carrinho.js        # Módulo do carrinho
│   ├── validacao.js       # Validação de formulários
│   ├── ui.js              # Templates e componentes UI
│   └── main.js            # Inicialização da aplicação
├── index.html             # Página inicial
├── produtos.html          # Catálogo de produtos
├── cadastro.html          # Formulário de cadastro
└── README.md
```

---

## 📄 Páginas

### 1. Home (index.html)
- Hero section com produtos em destaque
- Grid de categorias
- Produtos em oferta
- Banner promocional
- Vantagens da loja

### 2. Produtos (produtos.html)
- Catálogo completo
- Sistema de filtros por categoria
- Ordenação (preço, nome, relevância)
- Busca de produtos
- Cards com ação de compra

### 3. Cadastro (cadastro.html)
- Formulário completo com validação
- Dados pessoais (nome, email, CPF, telefone)
- Data de nascimento com validação de idade
- Endereço com busca automática por CEP
- Senha com indicador de força
- Preferências (newsletter, WhatsApp)
- Aceite de termos

---

## 🎨 Sistema de Design

### Paleta de Cores - Roxo Gamer

| Cor | Hex | Uso |
|-----|-----|-----|
| Primária | `#8B5CF6` | CTAs, destaques, RGB |
| Secundária | `#06B6D4` | Acentos, gradientes |
| Accent | `#F472B6` | Badges, alertas |
| Fundo | `#0A0A0F` | Background principal |
| Card | `#16161F` | Cards e elevações |

### Tipografia

- **Display:** Orbitron (títulos principais)
- **Títulos:** Rajdhani (seções)
- **Corpo:** Space Grotesk (textos)

---

## 🔧 Módulos JavaScript

### dados.js
- Base de dados de produtos e categorias
- Funções utilitárias (formatação, busca, filtros)

### carrinho.js
- Gerenciamento de estado do carrinho
- Persistência com localStorage
- Cálculo de totais e frete

### validacao.js
- Máscaras de entrada (CPF, telefone, CEP)
- Validação de campos em tempo real
- Validação de CPF com algoritmo completo
- Indicador de força de senha
- Integração com ViaCEP

### ui.js
- Sistema de templates JavaScript
- Renderização dinâmica de produtos
- Sistema de filtros
- Carrinho lateral
- Notificações toast

### main.js
- Inicialização da aplicação
- Sistema SPA
- Animações de scroll
- Utilitários globais

---

## 🚀 Como Usar

1. Clone o repositório
2. Abra o arquivo `index.html` no navegador
3. Navegue pelas páginas e teste as funcionalidades

---

## ✨ Funcionalidades Implementadas

- ✅ Sistema SPA básico com navegação suave
- ✅ Templates JavaScript para renderização dinâmica
- ✅ Carrinho de compras com localStorage
- ✅ Sistema de favoritos
- ✅ Filtros e ordenação de produtos
- ✅ Busca de produtos
- ✅ Validação completa de formulários
- ✅ Máscaras de entrada (CPF, telefone, CEP)
- ✅ Busca automática de endereço por CEP
- ✅ Indicador de força de senha
- ✅ Notificações toast
- ✅ Menu mobile responsivo
- ✅ Design responsivo
- ✅ Animações e transições
- ✅ Efeitos visuais (grain, glow)

---

## 👨‍💻 Autor

Projeto acadêmico - Desenvolvimento Front-end - Entrega III

---

⭐ Se este projeto te ajudou, deixe uma estrela!
