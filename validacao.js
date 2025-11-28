/**
 * ============================================
 * TECHFORGE - MÓDULO DE VALIDAÇÃO
 * Validação de formulários e máscaras de entrada
 * ============================================
 */

const Validacao = (function() {
    
    // ========== MÁSCARAS ==========
    
    /**
     * Aplica máscara de CPF
     * @param {string} valor - Valor a ser formatado
     * @returns {string} CPF formatado
     */
    function mascaraCPF(valor) {
        return valor
            .replace(/\D/g, '')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})/, '$1-$2')
            .replace(/(-\d{2})\d+?$/, '$1');
    }
    
    /**
     * Aplica máscara de telefone
     * @param {string} valor - Valor a ser formatado
     * @returns {string} Telefone formatado
     */
    function mascaraTelefone(valor) {
        return valor
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d)/, '$1-$2')
            .replace(/(-\d{4})\d+?$/, '$1');
    }
    
    /**
     * Aplica máscara de CEP
     * @param {string} valor - Valor a ser formatado
     * @returns {string} CEP formatado
     */
    function mascaraCEP(valor) {
        return valor
            .replace(/\D/g, '')
            .replace(/(\d{5})(\d)/, '$1-$2')
            .replace(/(-\d{3})\d+?$/, '$1');
    }
    
    /**
     * Aplica máscara de data
     * @param {string} valor - Valor a ser formatado
     * @returns {string} Data formatada
     */
    function mascaraData(valor) {
        return valor
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '$1/$2')
            .replace(/(\d{2})(\d)/, '$1/$2')
            .replace(/(\d{4})\d+?$/, '$1');
    }
    
    // ========== VALIDAÇÕES ==========
    
    /**
     * Valida CPF
     * @param {string} cpf - CPF a ser validado
     * @returns {boolean} Se é válido
     */
    function validarCPF(cpf) {
        cpf = cpf.replace(/\D/g, '');
        
        if (cpf.length !== 11) return false;
        
        // Verifica CPFs inválidos conhecidos
        if (/^(\d)\1+$/.test(cpf)) return false;
        
        // Validação dos dígitos verificadores
        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let resto = 11 - (soma % 11);
        let digito1 = resto > 9 ? 0 : resto;
        
        if (parseInt(cpf.charAt(9)) !== digito1) return false;
        
        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(cpf.charAt(i)) * (11 - i);
        }
        resto = 11 - (soma % 11);
        let digito2 = resto > 9 ? 0 : resto;
        
        return parseInt(cpf.charAt(10)) === digito2;
    }
    
    /**
     * Valida e-mail
     * @param {string} email - E-mail a ser validado
     * @returns {boolean} Se é válido
     */
    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    /**
     * Valida telefone
     * @param {string} telefone - Telefone a ser validado
     * @returns {boolean} Se é válido
     */
    function validarTelefone(telefone) {
        const numeros = telefone.replace(/\D/g, '');
        return numeros.length === 10 || numeros.length === 11;
    }
    
    /**
     * Valida CEP
     * @param {string} cep - CEP a ser validado
     * @returns {boolean} Se é válido
     */
    function validarCEP(cep) {
        const numeros = cep.replace(/\D/g, '');
        return numeros.length === 8;
    }
    
    /**
     * Valida data de nascimento (maior de idade)
     * @param {string} data - Data no formato YYYY-MM-DD
     * @returns {object} Resultado da validação
     */
    function validarDataNascimento(data) {
        const dataNascimento = new Date(data);
        const hoje = new Date();
        
        if (isNaN(dataNascimento.getTime())) {
            return { valido: false, mensagem: 'Data inválida' };
        }
        
        if (dataNascimento > hoje) {
            return { valido: false, mensagem: 'Data não pode ser no futuro' };
        }
        
        // Calcula idade
        let idade = hoje.getFullYear() - dataNascimento.getFullYear();
        const mesAtual = hoje.getMonth();
        const mesNascimento = dataNascimento.getMonth();
        
        if (mesAtual < mesNascimento || (mesAtual === mesNascimento && hoje.getDate() < dataNascimento.getDate())) {
            idade--;
        }
        
        if (idade < 18) {
            return { valido: false, mensagem: 'Você precisa ter pelo menos 18 anos' };
        }
        
        if (idade > 120) {
            return { valido: false, mensagem: 'Data de nascimento inválida' };
        }
        
        return { valido: true, mensagem: '' };
    }
    
    /**
     * Valida força da senha
     * @param {string} senha - Senha a ser validada
     * @returns {object} Resultado com nível e mensagem
     */
    function validarForcaSenha(senha) {
        let pontos = 0;
        let mensagens = [];
        
        if (senha.length >= 8) pontos++;
        else mensagens.push('Mínimo 8 caracteres');
        
        if (senha.length >= 12) pontos++;
        
        if (/[a-z]/.test(senha)) pontos++;
        else mensagens.push('Adicione letras minúsculas');
        
        if (/[A-Z]/.test(senha)) pontos++;
        else mensagens.push('Adicione letras maiúsculas');
        
        if (/[0-9]/.test(senha)) pontos++;
        else mensagens.push('Adicione números');
        
        if (/[^a-zA-Z0-9]/.test(senha)) pontos++;
        else mensagens.push('Adicione caracteres especiais');
        
        const niveis = [
            { nivel: 0, texto: 'Muito fraca', cor: '#EF4444' },
            { nivel: 1, texto: 'Fraca', cor: '#F59E0B' },
            { nivel: 2, texto: 'Razoável', cor: '#F59E0B' },
            { nivel: 3, texto: 'Boa', cor: '#10B981' },
            { nivel: 4, texto: 'Forte', cor: '#10B981' }
        ];
        
        const indice = Math.min(Math.floor(pontos / 1.5), 4);
        
        return {
            pontos,
            ...niveis[indice],
            mensagens,
            valido: pontos >= 4
        };
    }
    
    /**
     * Valida se as senhas coincidem
     * @param {string} senha - Senha original
     * @param {string} confirmacao - Confirmação da senha
     * @returns {boolean} Se são iguais
     */
    function validarConfirmacaoSenha(senha, confirmacao) {
        return senha === confirmacao && senha.length > 0;
    }
    
    // ========== APLICAÇÃO DE MÁSCARAS ==========
    
    /**
     * Inicializa as máscaras nos campos do formulário
     */
    function inicializarMascaras() {
        // CPF
        const campoCPF = document.getElementById('cpf');
        if (campoCPF) {
            campoCPF.addEventListener('input', function(e) {
                e.target.value = mascaraCPF(e.target.value);
            });
        }
        
        // Telefone
        const campoTelefone = document.getElementById('telefone');
        if (campoTelefone) {
            campoTelefone.addEventListener('input', function(e) {
                e.target.value = mascaraTelefone(e.target.value);
            });
        }
        
        // CEP
        const campoCEP = document.getElementById('cep');
        if (campoCEP) {
            campoCEP.addEventListener('input', function(e) {
                e.target.value = mascaraCEP(e.target.value);
            });
            
            // Busca endereço ao completar CEP
            campoCEP.addEventListener('blur', async function(e) {
                const cep = e.target.value.replace(/\D/g, '');
                if (cep.length === 8) {
                    await buscarEnderecoPorCEP(cep);
                }
            });
        }
        
        // Data de nascimento - define data máxima
        const campoData = document.getElementById('dataNascimento');
        if (campoData) {
            const hoje = new Date();
            const dataMax = hoje.toISOString().split('T')[0];
            campoData.setAttribute('max', dataMax);
        }
    }
    
    /**
     * Busca endereço por CEP usando ViaCEP
     * @param {string} cep - CEP para busca
     */
    async function buscarEnderecoPorCEP(cep) {
        try {
            // Simula a busca (em produção usaria a API ViaCEP)
            // Por ser um projeto acadêmico, simulamos o retorno
            const enderecosSimulados = {
                '01310100': { logradouro: 'Avenida Paulista', bairro: 'Bela Vista', localidade: 'São Paulo', uf: 'SP' },
                '22041080': { logradouro: 'Avenida Atlântica', bairro: 'Copacabana', localidade: 'Rio de Janeiro', uf: 'RJ' },
                '30130000': { logradouro: 'Praça Sete de Setembro', bairro: 'Centro', localidade: 'Belo Horizonte', uf: 'MG' }
            };
            
            // Tenta buscar na API real
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await response.json();
            
            if (!dados.erro) {
                preencherEndereco(dados);
            }
        } catch (error) {
            console.log('Erro ao buscar CEP:', error);
            // Em caso de erro, não faz nada
        }
    }
    
    /**
     * Preenche os campos de endereço
     * @param {object} dados - Dados do endereço
     */
    function preencherEndereco(dados) {
        const campoEndereco = document.getElementById('endereco');
        const campoBairro = document.getElementById('bairro');
        const campoCidade = document.getElementById('cidade');
        const campoEstado = document.getElementById('estado');
        
        if (campoEndereco && dados.logradouro) campoEndereco.value = dados.logradouro;
        if (campoBairro && dados.bairro) campoBairro.value = dados.bairro;
        if (campoCidade && dados.localidade) campoCidade.value = dados.localidade;
        if (campoEstado && dados.uf) campoEstado.value = dados.uf;
        
        // Foca no campo número
        const campoNumero = document.getElementById('numero');
        if (campoNumero) campoNumero.focus();
    }
    
    // ========== VALIDAÇÃO DO FORMULÁRIO ==========
    
    /**
     * Mostra erro no campo
     * @param {HTMLElement} campo - Campo do formulário
     * @param {string} mensagem - Mensagem de erro
     */
    function mostrarErro(campo, mensagem) {
        campo.classList.add('form-input--erro');
        campo.classList.remove('form-input--sucesso');
        
        const erroElement = document.getElementById(`${campo.id}-erro`);
        if (erroElement) {
            erroElement.textContent = `⚠️ ${mensagem}`;
            erroElement.style.display = 'block';
        }
    }
    
    /**
     * Mostra sucesso no campo
     * @param {HTMLElement} campo - Campo do formulário
     */
    function mostrarSucesso(campo) {
        campo.classList.remove('form-input--erro');
        campo.classList.add('form-input--sucesso');
        
        const erroElement = document.getElementById(`${campo.id}-erro`);
        if (erroElement) {
            erroElement.textContent = '';
            erroElement.style.display = 'none';
        }
    }
    
    /**
     * Limpa validação do campo
     * @param {HTMLElement} campo - Campo do formulário
     */
    function limparValidacao(campo) {
        campo.classList.remove('form-input--erro', 'form-input--sucesso');
        
        const erroElement = document.getElementById(`${campo.id}-erro`);
        if (erroElement) {
            erroElement.textContent = '';
            erroElement.style.display = 'none';
        }
    }
    
    /**
     * Valida um campo específico
     * @param {HTMLElement} campo - Campo a ser validado
     * @returns {boolean} Se é válido
     */
    function validarCampo(campo) {
        const valor = campo.value.trim();
        const tipo = campo.type;
        const id = campo.id;
        
        // Campo vazio e obrigatório
        if (campo.required && !valor) {
            mostrarErro(campo, 'Este campo é obrigatório');
            return false;
        }
        
        // Campo vazio e não obrigatório
        if (!campo.required && !valor) {
            limparValidacao(campo);
            return true;
        }
        
        // Validações específicas
        switch (id) {
            case 'nome':
                if (valor.length < 3) {
                    mostrarErro(campo, 'Nome deve ter pelo menos 3 caracteres');
                    return false;
                }
                if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(valor)) {
                    mostrarErro(campo, 'Nome deve conter apenas letras');
                    return false;
                }
                break;
                
            case 'email':
                if (!validarEmail(valor)) {
                    mostrarErro(campo, 'E-mail inválido');
                    return false;
                }
                break;
                
            case 'cpf':
                if (!validarCPF(valor)) {
                    mostrarErro(campo, 'CPF inválido');
                    return false;
                }
                break;
                
            case 'telefone':
                if (!validarTelefone(valor)) {
                    mostrarErro(campo, 'Telefone inválido');
                    return false;
                }
                break;
                
            case 'dataNascimento':
                const resultadoData = validarDataNascimento(valor);
                if (!resultadoData.valido) {
                    mostrarErro(campo, resultadoData.mensagem);
                    return false;
                }
                break;
                
            case 'cep':
                if (!validarCEP(valor)) {
                    mostrarErro(campo, 'CEP inválido');
                    return false;
                }
                break;
                
            case 'senha':
                const forcaSenha = validarForcaSenha(valor);
                if (!forcaSenha.valido) {
                    mostrarErro(campo, 'Senha muito fraca');
                    return false;
                }
                break;
                
            case 'confirmarSenha':
                const senha = document.getElementById('senha').value;
                if (!validarConfirmacaoSenha(senha, valor)) {
                    mostrarErro(campo, 'As senhas não coincidem');
                    return false;
                }
                break;
        }
        
        mostrarSucesso(campo);
        return true;
    }
    
    /**
     * Valida todo o formulário
     * @param {HTMLFormElement} formulario - Formulário a ser validado
     * @returns {boolean} Se é válido
     */
    function validarFormulario(formulario) {
        const campos = formulario.querySelectorAll('input, select, textarea');
        let valido = true;
        let primeiroCampoInvalido = null;
        
        campos.forEach(campo => {
            if (!validarCampo(campo)) {
                valido = false;
                if (!primeiroCampoInvalido) {
                    primeiroCampoInvalido = campo;
                }
            }
        });
        
        // Valida checkbox de termos
        const termos = document.getElementById('termos');
        if (termos && !termos.checked) {
            const erroTermos = document.getElementById('termos-erro');
            if (erroTermos) {
                erroTermos.textContent = '⚠️ Você precisa aceitar os termos';
                erroTermos.style.display = 'block';
            }
            valido = false;
            if (!primeiroCampoInvalido) {
                primeiroCampoInvalido = termos;
            }
        }
        
        // Foca no primeiro campo inválido
        if (primeiroCampoInvalido) {
            primeiroCampoInvalido.focus();
            primeiroCampoInvalido.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        return valido;
    }
    
    /**
     * Inicializa validação em tempo real
     */
    function inicializarValidacaoTempoReal() {
        const formulario = document.getElementById('formularioCadastro');
        if (!formulario) return;
        
        const campos = formulario.querySelectorAll('input, select, textarea');
        
        campos.forEach(campo => {
            // Valida ao sair do campo
            campo.addEventListener('blur', function() {
                if (this.value.trim()) {
                    validarCampo(this);
                }
            });
            
            // Remove erro ao digitar
            campo.addEventListener('input', function() {
                if (this.classList.contains('form-input--erro')) {
                    limparValidacao(this);
                }
            });
        });
        
        // Indicador de força da senha
        const campoSenha = document.getElementById('senha');
        const indicadorForca = document.getElementById('senhaForca');
        
        if (campoSenha && indicadorForca) {
            campoSenha.addEventListener('input', function() {
                const forca = validarForcaSenha(this.value);
                
                if (this.value.length > 0) {
                    indicadorForca.style.display = 'block';
                    
                    const barras = indicadorForca.querySelectorAll('.senha-forca__barra');
                    const texto = indicadorForca.querySelector('.senha-forca__texto');
                    
                    barras.forEach((barra, index) => {
                        if (index < forca.nivel + 1) {
                            barra.style.background = forca.cor;
                        } else {
                            barra.style.background = 'var(--cor-borda)';
                        }
                    });
                    
                    if (texto) {
                        texto.textContent = forca.texto;
                        texto.style.color = forca.cor;
                    }
                } else {
                    indicadorForca.style.display = 'none';
                }
            });
        }
        
        // Limpa erro dos termos ao clicar
        const termos = document.getElementById('termos');
        if (termos) {
            termos.addEventListener('change', function() {
                const erroTermos = document.getElementById('termos-erro');
                if (erroTermos) {
                    erroTermos.textContent = '';
                    erroTermos.style.display = 'none';
                }
            });
        }
    }
    
    /**
     * Inicializa o módulo de validação
     */
    function inicializar() {
        inicializarMascaras();
        inicializarValidacaoTempoReal();
        
        // Handler do formulário
        const formulario = document.getElementById('formularioCadastro');
        if (formulario) {
            formulario.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validarFormulario(this)) {
                    // Formulário válido - simula envio
                    const btnSubmit = document.getElementById('btnSubmit');
                    const textoOriginal = btnSubmit.innerHTML;
                    
                    btnSubmit.disabled = true;
                    btnSubmit.innerHTML = '<span class="loader" style="width: 20px; height: 20px; border-width: 2px;"></span> Enviando...';
                    
                    // Simula requisição
                    setTimeout(() => {
                        mostrarToast('Cadastro realizado!', 'Sua conta foi criada com sucesso.', 'sucesso');
                        formulario.reset();
                        
                        // Limpa todas as validações visuais
                        const campos = formulario.querySelectorAll('input, select, textarea');
                        campos.forEach(campo => limparValidacao(campo));
                        
                        // Esconde indicador de força
                        const indicadorForca = document.getElementById('senhaForca');
                        if (indicadorForca) indicadorForca.style.display = 'none';
                        
                        btnSubmit.disabled = false;
                        btnSubmit.innerHTML = textoOriginal;
                    }, 2000);
                } else {
                    mostrarToast('Erro no formulário', 'Verifique os campos destacados.', 'erro');
                }
            });
        }
    }
    
    // API pública
    return {
        inicializar,
        validarCampo,
        validarFormulario,
        validarCPF,
        validarEmail,
        validarTelefone,
        validarCEP,
        mascaraCPF,
        mascaraTelefone,
        mascaraCEP
    };
})();

// Expõe globalmente
window.Validacao = Validacao;
