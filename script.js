// Dados das aulas
const aulas = {
    1: {
        titulo: "Introdução ao MySQL",
        conteudo: `
            <h3>O que é MySQL?</h3>
            <p>MySQL é um sistema de gerenciamento de banco de dados relacional (RDBMS) de código aberto.</p>
            
            <h4>Características principais:</h4>
            <ul>
                <li>Open source e gratuito</li>
                <li>Alta performance</li>
                <li>Segurança robusta</li>
                <li>Facilidade de uso</li>
                <li>Compatibilidade multiplataforma</li>
            </ul>
            
            <h4>Instalação:</h4>
            <pre><code># Ubuntu/Debian
sudo apt-get install mysql-server

# macOS
brew install mysql

# Windows
Baixe em: mysql.com/downloads</code></pre>
            
            <h4>Primeiros comandos:</h4>
            <pre><code>-- Conectar ao MySQL
mysql -u root -p

-- Verificar versão
SELECT version();

-- Listar bancos de dados
SHOW DATABASES;

-- Criar banco de dados
CREATE DATABASE meubanco;</code></pre>
        `
    },
    2: {
        titulo: "Tipos de Dados em MySQL",
        conteudo: `
            <h2>📚 Tipos de Dados em MySQL</h2>
            <p>Os tipos de dados são fundamentais para definir o tipo de informação que cada coluna pode armazenar. Vamos explorar cada categoria com exemplos práticos.</p>
            
            <h3>1. 🧮 Tipos Numéricos</h3>
            <h4>1.1 Inteiros - Números sem parte decimal</h4>
            <pre><code>-- Criando tabela com tipos inteiros
CREATE TABLE exemplos_inteiros (
    id_tiny TINYINT,           -- -128 a 127 (assinado) / 0 a 255 (não assinado)
    id_small SMALLINT,         -- -32,768 a 32,767
    id_medium MEDIUMINT,       -- -8,388,608 a 8,388,607
    id_int INT,                -- -2,147,483,648 a 2,147,483,647
    id_big BIGINT              -- -9,223,372,036,854,775,808 a 9,223,372,036,854,775,807
);

-- Exemplo com valores
INSERT INTO exemplos_inteiros VALUES
(100, 30000, 5000000, 2000000000, 9000000000000000000);

-- UNSIGNED (apenas números positivos)
CREATE TABLE numeros_positivos (
    idade TINYINT UNSIGNED,    -- 0 a 255
    populacao INT UNSIGNED     -- 0 a 4,294,967,295
);</code></pre>

            <h4>1.2 Decimais - Números com parte decimal</h4>
            <pre><code>CREATE TABLE exemplos_decimais (
    -- DECIMAL(precisão, escala) - armazenamento exato
    preco DECIMAL(10, 2),      -- 10 dígitos no total, 2 após a vírgula
    
    -- Aproximados - para cálculos científicos
    temperatura FLOAT,         -- Precisão simples (4 bytes)
    distancia DOUBLE,          -- Precisão dupla (8 bytes)
    valor REAL                 -- Sinônimo para DOUBLE
);

-- Inserindo valores
INSERT INTO exemplos_decimais VALUES
(2999.99, 36.5, 384400.25, 3.141592653589793);</code></pre>

            <h3>2. 📅 Data e Hora</h3>
            <pre><code>CREATE TABLE exemplos_data_tempo (
    data_nascimento DATE,              -- 'YYYY-MM-DD'
    data_hora_criacao DATETIME,        -- 'YYYY-MM-DD HH:MM:SS'
    ultimo_acesso TIMESTAMP,           -- 'YYYY-MM-DD HH:MM:SS' (auto-atualizável)
    horario_entrada TIME,              -- 'HH:MM:SS'
    ano_fabricacao YEAR,               -- 'YYYY' ou 'YY'
    data_hora_utc DATETIME(6)          -- Com microssegundos
);

-- TIMESTAMP auto-atualizável
CREATE TABLE logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mensagem TEXT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);</code></pre>

            <h3>3. 🔤 Texto e Caracteres</h3>
            <h4>3.1 Strings de Tamanho Fixo/Variável</h4>
            <pre><code>CREATE TABLE exemplos_texto (
    -- CHAR - tamanho fixo (mais rápido para buscas)
    codigo CHAR(10),           -- Sempre ocupa 10 caracteres
    uf CHAR(2),               -- 'SP', 'RJ', 'MG'
    
    -- VARCHAR - tamanho variável (economiza espaço)
    nome VARCHAR(100),        -- Até 100 caracteres
    email VARCHAR(255),
    
    -- TEXT - para textos longos
    descricao_curta TEXT,     -- Até 65,535 caracteres
    artigo MEDIUMTEXT,        -- Até 16,777,215 caracteres
    livro LONGTEXT            -- Até 4,294,967,295 caracteres
);</code></pre>

            <h4>3.2 Tipos Especiais de Texto</h4>
            <pre><code>-- ENUM - lista de valores pré-definidos
CREATE TABLE pedidos (
    id INT,
    status ENUM('pendente', 'processando', 'enviado', 'entregue', 'cancelado')
);

-- SET - múltiplas escolhas de valores pré-definidos
CREATE TABLE usuarios (
    id INT,
    permissoes SET('ler', 'escrever', 'editar', 'excluir', 'admin')
);</code></pre>

            <h3>4. 💾 Tipos Binários (BLOB)</h3>
            <pre><code>CREATE TABLE arquivos (
    id INT,
    nome VARCHAR(255),
    
    -- Para pequenos arquivos binários
    icone TINYBLOB,           -- Até 255 bytes
    
    -- Para arquivos médios (PDFs, imagens pequenas)
    documento BLOB,           -- Até 65,535 bytes
    
    -- Para arquivos grandes (imagens, arquivos)
    imagem MEDIUMBLOB,        -- Até 16,777,215 bytes
    
    -- Para arquivos muito grandes (vídeos)
    video LONGBLOB           -- Até 4,294,967,295 bytes
);</code></pre>

            <h3>5. 🗺️ Tipos Espaciais (Geometria)</h3>
            <pre><code>CREATE TABLE localizacoes (
    id INT,
    nome VARCHAR(100),
    
    -- Ponto (coordenadas)
    coordenada POINT,                 -- Ex: POINT(10, 20)
    
    -- Linha
    rota LINESTRING,                  -- Vários pontos conectados
    
    -- Polígono
    area POLYGON,                     -- Área fechada
    
    -- Coleção de polígonos
    regiao MULTIPOLYGON,              -- Várias áreas
    
    -- Geometria genérica
    forma GEOMETRY                    -- Qualquer tipo geométrico
);</code></pre>

            <h3>6. 📊 Tabela de Referência Rápida</h3>
            <table class="ref-table">
                <tr>
                    <th>Tipo</th>
                    <th>Uso Recomendado</th>
                    <th>Exemplo</th>
                </tr>
                <tr>
                    <td><code>TINYINT</code></td>
                    <td>Idades, flags booleanas</td>
                    <td><code>idade TINYINT UNSIGNED</code></td>
                </tr>
                <tr>
                    <td><code>INT</code></td>
                    <td>IDs, contadores</td>
                    <td><code>id INT AUTO_INCREMENT</code></td>
                </tr>
                <tr>
                    <td><code>DECIMAL</code></td>
                    <td>Valores monetários</td>
                    <td><code>preco DECIMAL(10,2)</code></td>
                </tr>
                <tr>
                    <td><code>DATE</code></td>
                    <td>Datas sem hora</td>
                    <td><code>data_nascimento DATE</code></td>
                </tr>
                <tr>
                    <td><code>DATETIME</code></td>
                    <td>Datas com hora</td>
                    <td><code>data_cadastro DATETIME</code></td>
                </tr>
                <tr>
                    <td><code>VARCHAR</code></td>
                    <td>Textos de tamanho variável</td>
                    <td><code>nome VARCHAR(100)</code></td>
                </tr>
                <tr>
                    <td><code>TEXT</code></td>
                    <td>Textos longos</td>
                    <td><code>descricao TEXT</code></td>
                </tr>
            </table>

            <h3>7. 💡 Boas Práticas</h3>
            <ul>
                <li>Use o menor tipo possível que acomode seus dados</li>
                <li>Prefira INT sobre BIGINT quando possível</li>
                <li>Use DECIMAL para valores monetários (não FLOAT/Double)</li>
                <li>Prefira VARCHAR sobre CHAR para dados variáveis</li>
                <li>Use ENUM para valores fixos conhecidos</li>
            </ul>

            <h3>8. 🎯 Exemplo Prático Completo</h3>
            <p>Vamos criar um banco de dados de e-commerce completo, com tabelas para clientes, produtos e pedidos:</p>
            <pre><code>-- Banco de dados de e-commerce
CREATE DATABASE ecommerce_example;
USE ecommerce_example;

CREATE TABLE clientes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    cpf CHAR(11) UNIQUE NOT NULL,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    data_nascimento DATE,
    ativo BOOLEAN DEFAULT TRUE,
    data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE produtos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    codigo CHAR(10) UNIQUE NOT NULL,
    nome VARCHAR(200) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) UNSIGNED NOT NULL,
    estoque MEDIUMINT UNSIGNED DEFAULT 0,
    categoria ENUM('eletronicos', 'roupas', 'alimentos', 'livros'),
    peso FLOAT,
    dimensoes VARCHAR(50),
    foto MEDIUMBLOB,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedidos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT UNSIGNED,
    status ENUM('criado', 'pago', 'enviado', 'entregue', 'cancelado') DEFAULT 'criado',
    total DECIMAL(12,2) NOT NULL,
    metodo_pagamento SET('cartao', 'boleto', 'pix', 'transferencia'),
    data_pedido DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_entrega DATE,
    endereco_entrega TEXT,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

            <h3>9. Exercícios Práticos</h3>
            <h3>Criando Tabelas no MySQL</h3>
            
            <h4>Sintaxe básica:</h4>
            <pre><code>CREATE TABLE [IF NOT EXISTS] nome_tabela (
    coluna1 tipo_dado [restricoes],
    coluna2 tipo_dado [restricoes],
    ...
    [restricoes_tabela]
);</code></pre>
            
            <h4>Exemplo completo:</h4>
            <pre><code>CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    estoque INT UNSIGNED DEFAULT 0,
    categoria ENUM('eletronicos', 'roupas', 'alimentos'),
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
                         ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_nome (nome),
    INDEX idx_categoria (categoria)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;</code></pre>
            
            <h4>Restrições comuns:</h4>
            <ul>
                <li><code>PRIMARY KEY</code> - Chave primária</li>
                <li><code>FOREIGN KEY</code> - Chave estrangeira</li>
                <li><code>UNIQUE</code> - Valores únicos</li>
                <li><code>NOT NULL</code> - Não pode ser nulo</li>
                <li><code>DEFAULT</code> - Valor padrão</li>
                <li><code>CHECK</code> - Verificação de valor</li>
            </ul>
            
            <h4>Verificando a tabela:</h4>
            <pre><code>-- Ver estrutura
DESCRIBE produtos;

-- Ver SQL de criação
SHOW CREATE TABLE produtos;

-- Listar tabelas
SHOW TABLES;</code></pre>
        `
    }
};

// Dados do quiz
const quizData = [
    {
        pergunta: "Qual tipo de dado deve ser usado para armazenar valores monetários?",
        opcoes: [
            { texto: "FLOAT", correto: false },
            { texto: "INT", correto: false },
            { texto: "DECIMAL", correto: true },
            { texto: "VARCHAR", correto: false }
        ],
        explicacao: "DECIMAL deve ser usado para valores monetários porque mantém precisão exata, enquanto FLOAT pode ter erros de arredondamento."
    },
    {
        pergunta: "Qual a diferença entre CHAR e VARCHAR?",
        opcoes: [
            { texto: "CHAR é mais rápido, VARCHAR economiza espaço", correto: true },
            { texto: "VARCHAR é mais rápido, CHAR economiza espaço", correto: false },
            { texto: "São exatamente iguais", correto: false },
            { texto: "CHAR aceita apenas números", correto: false }
        ],
        explicacao: "CHAR tem tamanho fixo e é mais rápido para buscas, enquanto VARCHAR tem tamanho variável e economiza espaço de armazenamento."
    },
    {
        pergunta: "Qual tipo é melhor para armazenar uma data de nascimento?",
        opcoes: [
            { texto: "DATETIME", correto: false },
            { texto: "TIMESTAMP", correto: false },
            { texto: "DATE", correto: true },
            { texto: "TIME", correto: false }
        ],
        explicacao: "DATE é o tipo específico para armazenar apenas datas, sem informação de hora."
    }
];

// Estado do aplicativo
let estado = {
    aulaAtual: null,
    quizAtual: 0,
    quizPontuacao: 0,
    quizRespostas: [],
    codigoSalvo: localStorage.getItem('mysql_codigo') || ''
};

// Função para mostrar/ocultar soluções dos exercícios
function mostrarSolucao(id) {
    const solucao = document.getElementById(id);
    if (solucao) {
        solucao.classList.toggle('hidden');
        
        // Atualiza o texto do botão
        const btn = event.target;
        if (solucao.classList.contains('hidden')) {
            btn.innerHTML = '<i class="fas fa-lightbulb"></i> Mostrar Solução';
        } else {
            btn.innerHTML = '<i class="fas fa-eye-slash"></i> Ocultar Solução';
        }
    }
}

// Funções do Modal
function abrirAula(id) {
    estado.aulaAtual = id;
    const aula = aulas[id];
    
    document.getElementById('modal-titulo').textContent = aula.titulo;
    document.getElementById('modal-conteudo').innerHTML = aula.conteudo;
    document.getElementById('modal-aula').style.display = 'flex';
    
    // Adiciona classes para formatação
    const tables = document.querySelectorAll('.ref-table');
    tables.forEach(table => {
        table.classList.add('styled-table');
    });
}

function fecharModal() {
    document.getElementById('modal-aula').style.display = 'none';
    estado.aulaAtual = null;
}

// Funções do Playground
function executarSQL() {
    const editor = document.getElementById('sql-editor');
    const codigo = editor.textContent || editor.innerText;
    const resultado = document.getElementById('sql-result');
    const consoleOutput = document.getElementById('console-output');
    
    // Simulação de execução (em um projeto real, isso se conectaria a um backend)
    const startTime = performance.now();
    
    try {
        // Análise simples do código para simulação
        const linhas = codigo.trim().split('\n');
        const primeiraLinha = linhas[0]?.trim().toUpperCase() || '';
        
        if (primeiraLinha.includes('CREATE TABLE')) {
            resultado.innerHTML = `
                <div class="query-success">
                    <i class="fas fa-check-circle"></i>
                    <p>Tabela criada com sucesso!</p>
                </div>
            `;
            consoleOutput.textContent = "> Query executada com sucesso. Tabela criada.";
        } 
        else if (primeiraLinha.includes('SELECT')) {
            // Resultado simulado
            const mockData = [
                { id: 1, nome: 'João Silva', email: 'joao@email.com', idade: 25, ativo: 'Sim' },
                { id: 2, nome: 'Maria Santos', email: 'maria@email.com', idade: 30, ativo: 'Sim' },
                { id: 3, nome: 'Pedro Costa', email: 'pedro@email.com', idade: 22, ativo: 'Não' }
            ];
            
            let html = '<table class="result-table">';
            html += '<tr><th>ID</th><th>Nome</th><th>Email</th><th>Idade</th><th>Ativo</th></tr>';
            
            mockData.forEach(row => {
                html += `<tr>
                    <td>${row.id}</td>
                    <td>${row.nome}</td>
                    <td>${row.email}</td>
                    <td>${row.idade}</td>
                    <td>${row.ativo}</td>
                </tr>`;
            });
            
            html += '</table>';
            resultado.innerHTML = html;
            consoleOutput.textContent = "> Query executada. 3 linhas retornadas.";
            
            // Atualizar contador
            document.getElementById('row-count').textContent = '3 linhas retornadas';
        }
        else if (primeiraLinha.includes('INSERT')) {
            resultado.innerHTML = `
                <div class="query-success">
                    <i class="fas fa-check-circle"></i>
                    <p>Dados inseridos com sucesso!</p>
                    <small>1 linha(s) afetada(s)</small>
                </div>
            `;
            consoleOutput.textContent = "> Query OK, 1 row affected";
        }
        else if (primeiraLinha.includes('UPDATE')) {
            resultado.innerHTML = `
                <div class="query-success">
                    <i class="fas fa-check-circle"></i>
                    <p>Dados atualizados com sucesso!</p>
                </div>
            `;
            consoleOutput.textContent = "> Query OK, rows matched: 1, changed: 1";
        }
        else {
            resultado.innerHTML = `
                <div class="query-success">
                    <i class="fas fa-check-circle"></i>
                    <p>Comando executado com sucesso!</p>
                </div>
            `;
            consoleOutput.textContent = "> Query OK";
        }
        
        // Calcular tempo
        const endTime = performance.now();
        const tempo = Math.round(endTime - startTime);
        document.getElementById('query-time').textContent = `Tempo: ${tempo}ms`;
        
    } catch (error) {
        resultado.innerHTML = `
            <div class="query-error">
                <i class="fas fa-exclamation-circle"></i>
                <p>Erro na execução do SQL:</p>
                <pre>${error.message}</pre>
            </div>
        `;
        consoleOutput.textContent = `> ERRO: ${error.message}`;
    }
}

function limparEditor() {
    document.getElementById('sql-editor').textContent = '';
    document.getElementById('sql-result').innerHTML = `
        <div class="empty-result">
            <i class="fas fa-code"></i>
            <p>Execute um query para ver os resultados aqui</p>
        </div>
    `;
    document.getElementById('console-output').textContent = '> Aguardando execução...';
}

function salvarCodigo() {
    const editor = document.getElementById('sql-editor');
    const codigo = editor.textContent || editor.innerText;
    localStorage.setItem('mysql_codigo', codigo);
    
    // Feedback visual
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Salvo!';
    btn.style.background = 'var(--success)';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
}

function carregarTemplate(tipo) {
    const editor = document.getElementById('sql-editor');
    
    const templates = {
        select: `-- Consulta básica
SELECT 
    nome,
    email,
    data_cadastro
FROM usuarios
WHERE ativo = 1
ORDER BY nome ASC
LIMIT 10;`,
        
        insert: `-- Inserir múltiplos registros
INSERT INTO produtos (nome, preco, categoria) VALUES
('Notebook Dell', 3500.00, 'eletronicos'),
('Camiseta Básica', 49.90, 'roupas'),
('Arroz 5kg', 25.90, 'alimentos');`,
        
        update: `-- Atualizar registros
UPDATE usuarios 
SET 
    ultimo_acesso = NOW(),
    contador_acesso = contador_acesso + 1
WHERE id = 1;`,
        
        joins: `-- JOIN entre tabelas
SELECT 
    p.nome AS produto,
    c.nome AS categoria,
    p.preco,
    p.estoque
FROM produtos p
INNER JOIN categorias c ON p.categoria_id = c.id
WHERE p.ativo = 1
ORDER BY p.preco DESC;`
    };
    
    editor.textContent = templates[tipo] || templates.select;
}

// Funções dos Exercícios
function mostrarSolucao(numero) {
    const solucao = document.getElementById(`solucao-${numero}`);
    solucao.classList.toggle('hidden');
    
    const btn = event.target.closest('button');
    if (solucao.classList.contains('hidden')) {
        btn.innerHTML = '<i class="fas fa-lightbulb"></i> Ver Solução';
    } else {
        btn.innerHTML = '<i class="fas fa-eye-slash"></i> Ocultar Solução';
    }
}

function testarExercicio(numero) {
    // Carrega o código da solução no playground
    const solucao = document.getElementById(`solucao-${numero}`);
    const codigo = solucao.querySelector('code').textContent;
    
    document.getElementById('sql-editor').textContent = codigo;
    
    // Rola até o playground
    document.getElementById('playground').scrollIntoView({ behavior: 'smooth' });
    
    // Destaque visual
    const editor = document.getElementById('sql-editor');
    editor.style.animation = 'pulse 1s';
    setTimeout(() => {
        editor.style.animation = '';
    }, 1000);
}

// Funções do Quiz
function carregarQuiz() {
    if (estado.quizAtual >= quizData.length) {
        estado.quizAtual = 0;
        estado.quizPontuacao = 0;
        estado.quizRespostas = [];
    }
    
    const pergunta = quizData[estado.quizAtual];
    const quizOptions = document.getElementById('quiz-options');
    
    // Atualizar pergunta
    document.getElementById('question-text').textContent = pergunta.pergunta;
    document.getElementById('quiz-counter').textContent = `Questão ${estado.quizAtual + 1} de ${quizData.length}`;
    
    // Atualizar barra de progresso
    const progresso = ((estado.quizAtual) / quizData.length) * 100;
    document.querySelector('.progress-fill').style.width = `${progresso}%`;
    
    // Limpar opções anteriores
    quizOptions.innerHTML = '';
    
    // Adicionar novas opções
    pergunta.opcoes.forEach((opcao, index) => {
        const div = document.createElement('div');
        div.className = 'quiz-option';
        div.innerHTML = `
            <input type="radio" name="quiz" id="op${index}" value="${index}">
            <label for="op${index}">${opcao.texto}</label>
        `;
        div.onclick = () => selecionarOpcao(index);
        quizOptions.appendChild(div);
    });
    
    // Atualizar botões
    const btnAnterior = document.getElementById('btn-anterior');
    const btnProxima = document.getElementById('btn-proxima');
    const btnEnviar = document.getElementById('btn-enviar');
    
    btnAnterior.disabled = estado.quizAtual === 0;
    
    if (estado.quizAtual === quizData.length - 1) {
        btnProxima.classList.add('hidden');
        btnEnviar.classList.remove('hidden');
    } else {
        btnProxima.classList.remove('hidden');
        btnEnviar.classList.add('hidden');
    }
    
    // Mostrar feedback se já respondeu
    if (estado.quizRespostas[estado.quizAtual] !== undefined) {
        mostrarFeedback();
    }
}

function selecionarOpcao(index) {
    // Marcar opção selecionada
    const opcoes = document.querySelectorAll('.quiz-option');
    opcoes.forEach(op => op.classList.remove('selected'));
    opcoes[index].classList.add('selected');
    
    // Salvar resposta
    estado.quizRespostas[estado.quizAtual] = index;
    
    // Verificar se está correta
    const pergunta = quizData[estado.quizAtual];
    if (pergunta.opcoes[index].correto) {
        estado.quizPontuacao += 10;
        document.getElementById('quiz-score').textContent = estado.quizPontuacao;
    }
    
    // Mostrar feedback após um delay
    setTimeout(mostrarFeedback, 500);
}

function mostrarFeedback() {
    const pergunta = quizData[estado.quizAtual];
    const resposta = estado.quizRespostas[estado.quizAtual];
    
    if (resposta === undefined) return;
    
    const feedback = document.getElementById('quiz-feedback');
    feedback.classList.remove('hidden');
    
    const estaCorreto = pergunta.opcoes[resposta]?.correto;
    
    if (estaCorreto) {
        feedback.innerHTML = `
            <div class="feedback-correct">
                <i class="fas fa-check-circle"></i>
                <strong>Correto!</strong>
                <p>${pergunta.explicacao}</p>
            </div>
        `;
        feedback.className = 'quiz-feedback feedback-correct';
    } else {
        feedback.innerHTML = `
            <div class="feedback-incorrect">
                <i class="fas fa-times-circle"></i>
                <strong>Incorreto</strong>
                <p>${pergunta.explicacao}</p>
            </div>
        `;
        feedback.className = 'quiz-feedback feedback-incorrect';
    }
}

function quizAnterior() {
    if (estado.quizAtual > 0) {
        estado.quizAtual--;
        carregarQuiz();
    }
}

function quizProxima() {
    if (estado.quizAtual < quizData.length - 1) {
        estado.quizAtual++;
        carregarQuiz();
    }
}

function enviarQuiz() {
    const acertos = estado.quizPontuacao / 10;
    const total = quizData.length;
    
    const feedback = document.getElementById('quiz-feedback');
    feedback.innerHTML = `
        <div class="feedback-complete">
            <h3><i class="fas fa-trophy"></i> Quiz Concluído!</h3>
            <div class="score-display">
                <div class="score-circle">
                    <span>${estado.quizPontuacao}</span>
                    <small>pontos</small>
                </div>
                <div class="score-details">
                    <p>Você acertou <strong>${acertos}</strong> de <strong>${total}</strong> questões</p>
                    <p>Porcentagem: <strong>${Math.round((acertos/total)*100)}%</strong></p>
                </div>
            </div>
            <button onclick="reiniciarQuiz()" class="btn btn-primary">
                <i class="fas fa-redo"></i> Refazer Quiz
            </button>
        </div>
    `;
    feedback.classList.remove('hidden');
}

function reiniciarQuiz() {
    estado.quizAtual = 0;
    estado.quizPontuacao = 0;
    estado.quizRespostas = [];
    carregarQuiz();
    
    const feedback = document.getElementById('quiz-feedback');
    feedback.classList.add('hidden');
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Menu responsivo
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Fechar menu ao clicar em link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Carregar código salvo
    if (estado.codigoSalvo) {
        document.getElementById('sql-editor').textContent = estado.codigoSalvo;
    }
    
    // Iniciar quiz
    carregarQuiz();
    
    // Suavizar scroll para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Busca nas referências
    const searchInput = document.getElementById('search-ref');
    searchInput.addEventListener('input', function() {
        const termo = this.value.toLowerCase();
        const refItems = document.querySelectorAll('.ref-item');
        
        refItems.forEach(item => {
            const texto = item.textContent.toLowerCase();
            if (texto.includes(termo)) {
                item.style.display = 'block';
                item.style.animation = 'pulse 0.5s';
            } else {
                item.style.display = 'none';
            }
        });
    });
    
    // Adicionar animação de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    document.querySelectorAll('.aula-card, .exercicio-card, .ref-category').forEach(el => {
        observer.observe(el);
    });
});

// CSS adicional para componentes
const style = document.createElement('style');
style.textContent = `
    .styled-table {
        width: 100%;
        border-collapse: collapse;
        margin: 20px 0;
    }
    
    .styled-table th {
        background: var(--primary);
        color: white;
        padding: 12px;
        text-align: left;
    }
    
    .styled-table td {
        padding: 10px 12px;
        border-bottom: 1px solid var(--light-gray);
    }
    
    .styled-table tr:hover {
        background: #f5f9ff;
    }
    
    .query-success {
        text-align: center;
        padding: 40px;
        color: var(--success);
    }
    
    .query-error {
        text-align: center;
        padding: 40px;
        color: var(--danger);
    }
    
    .result-table {
        width: 100%;
        border-collapse: collapse;
    }
    
    .result-table th {
        background: #2d3436;
        color: white;
        padding: 10px;
        text-align: left;
        font-weight: 500;
    }
    
    .result-table td {
        padding: 10px;
        border-bottom: 1px solid #3d4348;
    }
    
    .result-table tr:hover {
        background: #252a31;
    }
    
    .feedback-correct {
        background: #d4edda;
        border: 2px solid #c3e6cb;
        color: #155724;
    }
    
    .feedback-incorrect {
        background: #f8d7da;
        border: 2px solid #f5c6cb;
        color: #721c24;
    }
    
    .feedback-complete {
        text-align: center;
        padding: 20px;
    }
    
    .score-display {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 30px;
        margin: 20px 0;
    }
    
    .score-circle {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        background: var(--primary);
        color: white;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }
    
    .score-circle span {
        font-size: 2rem;
        font-weight: bold;
    }
    
    .score-circle small {
        font-size: 0.8rem;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    .pulse {
        animation: pulse 0.5s ease;
    }
`;

document.head.appendChild(style);

// Adicionar alguns dados iniciais no localStorage para demonstração
if (!localStorage.getItem('mysql_quiz_score')) {
    localStorage.setItem('mysql_quiz_score', '0');
}

// Exemplo de template de código mais completo
const exemploAvancado = `-- Exemplo completo: Sistema de Blog
CREATE DATABASE IF NOT EXISTS blog;
USE blog;

-- Tabela de usuários
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha_hash VARCHAR(255) NOT NULL,
    nome_completo VARCHAR(100),
    bio TEXT,
    data_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    ativo BOOLEAN DEFAULT TRUE,
    INDEX idx_username (username),
    INDEX idx_email (email)
);

-- Tabela de posts
CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    slug VARCHAR(220) UNIQUE NOT NULL,
    conteudo LONGTEXT NOT NULL,
    resumo TEXT,
    autor_id INT NOT NULL,
    status ENUM('rascunho', 'revisao', 'publicado', 'arquivado') DEFAULT 'rascunho',
    visualizacoes INT UNSIGNED DEFAULT 0,
    data_publicacao DATETIME,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (autor_id) REFERENCES usuarios(id),
    INDEX idx_status (status),
    INDEX idx_autor (autor_id),
    FULLTEXT idx_search (titulo, conteudo, resumo)
) ENGINE=InnoDB;

-- Tabela de comentários
CREATE TABLE comentarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    usuario_id INT,
    nome_autor VARCHAR(100),
    email_autor VARCHAR(100),
    conteudo TEXT NOT NULL,
    aprovado BOOLEAN DEFAULT FALSE,
    data_comentario DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
    INDEX idx_post (post_id),
    INDEX idx_aprovado (aprovado)
);

-- Inserir dados de exemplo
INSERT INTO usuarios (username, email, senha_hash, nome_completo) VALUES
('maria_dev', 'maria@email.com', 'hash123', 'Maria Desenvolvedora'),
('joao_admin', 'joao@email.com', 'hash456', 'João Administrador');

INSERT INTO posts (titulo, slug, conteudo, autor_id, status, data_publicacao) VALUES
('Primeiro Post', 'primeiro-post', 'Conteúdo do primeiro post...', 1, 'publicado', NOW()),
('MySQL Tips', 'mysql-tips', 'Dicas avançadas de MySQL...', 2, 'publicado', NOW());

-- Consulta com JOIN e agregação
SELECT 
    u.username,
    u.nome_completo,
    COUNT(p.id) as total_posts,
    MAX(p.data_publicacao) as ultimo_post
FROM usuarios u
LEFT JOIN posts p ON u.id = p.autor_id 
    AND p.status = 'publicado'
GROUP BY u.id
HAVING total_posts > 0
ORDER BY total_posts DESC;`;

// Para adicionar este exemplo, basta chamar:
// document.getElementById('sql-editor').textContent = exemploAvancado;

// Botão Voltar ao Topo
const backToTopButton = document.getElementById('backToTop');

// Mostrar/ocultar o botão ao rolar a página
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

// Rolar suavemente para o topo ao clicar no botão
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Atualizar o ano do copyright
const currentYear = new Date().getFullYear();
const copyrightElement = document.querySelector('.footer-bottom p:first-child');
if (copyrightElement) {
    copyrightElement.textContent = copyrightElement.textContent.replace('2024', currentYear);
}

// Módulos Avançados - Adicionados dinamicamente ao objeto aulas
const modulosAvancados = {
    3: {
        titulo: "Consultas Avançadas",
        conteudo: `
            <h3>JOINs e Relacionamentos</h3>
            <p>Entenda como relacionar tabelas com diferentes tipos de JOIN.</p>
            
            <h4>Tipos de JOIN</h4>
            <pre><code>-- INNER JOIN: Retorna registros que têm correspondência em ambas as tabelas
SELECT p.nome, d.nome as departamento
FROM pessoas p
INNER JOIN departamentos d ON p.departamento_id = d.id;

-- LEFT JOIN: Retorna todos os registros da tabela à esquerda e os correspondentes da direita
SELECT p.nome, d.nome as departamento
FROM pessoas p
LEFT JOIN departamentos d ON p.departamento_id = d.id;

-- RIGHT JOIN: Retorna todos os registros da tabela à direita e os correspondentes da esquerda
SELECT p.nome, d.nome as departamento
FROM pessoas p
RIGHT JOIN departamentos d ON p.departamento_id = d.id;

-- FULL OUTER JOIN: Retorna registros quando há correspondência em qualquer uma das tabelas
-- (Não suportado nativamente no MySQL, use UNION de LEFT e RIGHT JOIN)
SELECT p.nome, d.nome as departamento
FROM pessoas p
LEFT JOIN departamentos d ON p.departamento_id = d.id
UNION
SELECT p.nome, d.nome as departamento
FROM pessoas p
RIGHT JOIN departamentos d ON p.departamento_id = d.id
WHERE p.id IS NULL;</code></pre>
            
            <h4>Subconsultas</h4>
            <pre><code>-- Subconsulta na cláusula WHERE
SELECT nome, salario
FROM funcionarios
WHERE salario > (SELECT AVG(salario) FROM funcionarios);

-- Subconsulta na cláusula FROM
SELECT d.nome, COUNT(f.id) as total_funcionarios
FROM departamentos d
LEFT JOIN funcionarios f ON d.id = f.departamento_id
GROUP BY d.id
HAVING total_funcionarios > 5;

-- Subconsulta na cláusula SELECT
SELECT 
    nome,
    salario,
    (SELECT AVG(salario) FROM funcionarios) as media_salarial,
    salario - (SELECT AVG(salario) FROM funcionarios) as diferenca
FROM funcionarios;</code></pre>
            
            <h4>Funções de Agregação Avançadas</h4>
            <pre><code>-- GROUP_CONCAT: Concatena valores de múltiplas linhas
SELECT 
    d.nome as departamento,
    GROUP_CONCAT(f.nome SEPARATOR ', ') as funcionarios
FROM departamentos d
LEFT JOIN funcionarios f ON d.id = f.departamento_id
GROUP BY d.id;

-- WINDOW FUNCTIONS (MySQL 8.0+)
SELECT 
    departamento,
    nome,
    salario,
    AVG(salario) OVER (PARTITION BY departamento) as media_departamento,
    RANK() OVER (PARTITION BY departamento ORDER BY salario DESC) as ranking_salarial
FROM funcionarios
ORDER BY departamento, ranking_salarial;</code></pre>
        `
    },
    
    4: {
        titulo: "Índices e Otimização",
        conteudo: `
            <h3>Índices no MySQL</h3>
            <p>Índices melhoram a velocidade das operações de busca em tabelas.</p>
            
            <h4>Criando Índices</h4>
            <pre><code>-- Índice simples
CREATE INDEX idx_nome ON clientes(nome);

-- Índice composto
CREATE INDEX idx_nome_sobrenome ON clientes(nome, sobrenome);

-- Índice único
CREATE UNIQUE INDEX idx_email ON clientes(email);

-- Índice FULLTEXT para buscas de texto completo
CREATE FULLTEXT INDEX idx_descricao ON produtos(descricao);</code></pre>
            
            <h4>EXPLAIN e Análise de Desempenho</h4>
            <pre><code>-- Analisar uma consulta
EXPLAIN SELECT * FROM clientes WHERE nome = 'João';

-- Exemplo de saída do EXPLAIN
-- +----+-------------+----------+------+---------------+------+---------+------+------+-------------+
-- | id | select_type | table    | type | possible_keys | key  | key_len | ref  | rows | Extra       |
-- +----+-------------+----------+------+---------------+------+---------+------+------+-------------+
-- |  1 | SIMPLE      | clientes | ref  | idx_nome      | idx_nome | 767     | const|    1 | Using where|
-- +----+-------------+----------+------+---------------+------+---------+------+------+-------------+</code></pre>
            
            <h4>Otimização de Consultas</h4>
            <ul>
                <li>Use SELECT apenas com as colunas necessárias</li>
                <li>Evite SELECT * em tabelas grandes</li>
                <li>Use LIMIT para limitar resultados</li>
                <li>Evite funções em colunas indexadas na cláusula WHERE</li>
                <li>Considere particionamento para tabelas muito grandes</li>
            </ul>
        `
    },
    
    5: {
        titulo: "Stored Procedures e Funções",
        conteudo: `
            <h3>Stored Procedures</h3>
            <p>Procedimentos armazenados que podem conter múltiplas instruções SQL.</p>
            
            <h4>Criando uma Stored Procedure</h4>
            <pre><code>DELIMITER //
CREATE PROCEDURE atualizar_salario(IN id_funcionario INT, IN percentual_aumento DECIMAL(5,2))
BEGIN
    DECLARE salario_atual DECIMAL(10,2);
    
    -- Obter salário atual
    SELECT salario INTO salario_atual 
    FROM funcionarios 
    WHERE id = id_funcionario;
    
    -- Atualizar salário
    UPDATE funcionarios 
    SET salario = salario * (1 + percentual_aumento/100)
    WHERE id = id_funcionario;
    
    -- Retornar mensagem
    SELECT CONCAT('Salário atualizado de ', salario_atual, ' para ', 
                 salario_atual * (1 + percentual_aumento/100)) as mensagem
    FROM funcionarios
    WHERE id = id_funcionario;
END //
DELIMITER ;

-- Chamando a procedure
CALL atualizar_salario(1, 10);  -- Aumenta 10% para o funcionário com ID 1</code></pre>
            
            <h3>Funções Armazenadas</h3>
            <pre><code>DELIMITER //
CREATE FUNCTION calcular_idade(data_nascimento DATE) 
RETURNS INT
DETERMINISTIC
BEGIN
    RETURN TIMESTAMPDIFF(YEAR, data_nascimento, CURDATE());
END //
DELIMITER ;

-- Usando a função
SELECT nome, calcular_idade(data_nascimento) as idade FROM clientes;</code></pre>
            
            <h3>Triggers</h3>
            <pre><code>-- Criar um trigger para auditoria
DELIMITER //
CREATE TRIGGER after_cliente_update
AFTER UPDATE ON clientes
FOR EACH ROW
BEGIN
    IF OLD.email != NEW.email THEN
        INSERT INTO auditoria (tabela, acao, id_registro, campo, valor_antigo, valor_novo, data_hora)
        VALUES ('clientes', 'UPDATE', NEW.id, 'email', OLD.email, NEW.email, NOW());
    END IF;
END //
DELIMITER ;</code></pre>
        `
    },
    
    6: {
        titulo: "Transações e Controle de Concorrência",
        conteudo: `
            <h3>Transações ACID</h3>
            <p>As transações garantem que um conjunto de operações seja concluído com sucesso ou falhe completamente.</p>
            
            <h4>Exemplo de Transação</h4>
            <pre><code>START TRANSACTION;

-- Tentar transferir dinheiro entre contas
UPDATE contas SET saldo = saldo - 100 WHERE id = 1;
UPDATE contas SET saldo = saldo + 100 WHERE id = 2;

-- Verificar se há saldo suficiente
IF (SELECT saldo FROM contas WHERE id = 1) < 0 THEN
    ROLLBACK;  -- Desfaz as alterações
    SELECT 'Erro: Saldo insuficiente' as mensagem;
ELSE
    COMMIT;  -- Confirma as alterações
    SELECT 'Transferência realizada com sucesso' as mensagem;
END IF;</code></pre>
            
            <h4>Níveis de Isolamento</h4>
            <pre><code>-- Definir nível de isolamento
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;

-- Níveis disponíveis:
-- READ UNCOMMITTED: Permite leituras sujas
-- READ COMMITTED: Apenas dados confirmados (padrão na maioria dos bancos)
-- REPEATABLE READ: Garante leituras consistentes (padrão no MySQL InnoDB)
-- SERIALIZABLE: Nível mais alto de isolamento</code></pre>
            
            <h4>Bloqueios (Locks)</h4>
            <pre><code>-- Bloqueio de leitura (compartilhado)
SELECT * FROM contas WHERE id = 1 LOCK IN SHARE MODE;

-- Bloqueio de escrita (exclusivo)
SELECT * FROM contas WHERE id = 1 FOR UPDATE;

-- Verificar bloqueios ativos
SHOW OPEN TABLES WHERE In_use > 0;
SHOW PROCESSLIST;</code></pre>
        `
    }
};

// Adicionar módulos avançados ao objeto aulas
Object.assign(aulas, modulosAvancados);

// Verificação do objeto aulas
console.log('Módulos carregados:', Object.keys(aulas).length);
console.log('Aulas disponíveis:', Object.values(aulas).map(aula => aula.titulo));

// Dados dos Exercícios
const exercisesData = [
    {
        id: 1,
        title: "Consulta Básica - Clientes do Brasil",
        difficulty: "facil",
        topics: ["select", "where"],
        points: 10,
        time: 5,
        description: `
            <p>Escreva uma consulta SQL para selecionar todos os clientes que são do Brasil.</p>
            <p><strong>Requisitos:</strong></p>
            <ul>
                <li>Selecione todas as colunas (*)</li>
                <li>Filtre apenas clientes do Brasil</li>
                <li>Ordene por nome em ordem alfabética</li>
            </ul>
        `,
        databaseSchema: `
-- Tabela: clientes
CREATE TABLE clientes (
    id INT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(100),
    pais VARCHAR(50),
    cidade VARCHAR(100),
    data_cadastro DATE,
    ativo BOOLEAN
);

-- Dados de exemplo:
INSERT INTO clientes VALUES
(1, 'João Silva', 'joao@email.com', 'Brasil', 'São Paulo', '2023-01-15', true),
(2, 'Maria Santos', 'maria@email.com', 'Brasil', 'Rio de Janeiro', '2023-02-20', true),
(3, 'John Smith', 'john@email.com', 'EUA', 'New York', '2023-03-10', true),
(4, 'Carlos Oliveira', 'carlos@email.com', 'Brasil', 'Belo Horizonte', '2023-04-05', true);
        `,
        hints: [
            "Use a cláusula WHERE para filtrar os resultados",
            "Para texto, use aspas simples: 'Brasil'",
            "Use ORDER BY para ordenar os resultados"
        ],
        solution: `SELECT * FROM clientes WHERE pais = 'Brasil' ORDER BY nome;`,
        expectedResult: [
            { id: 4, nome: 'Carlos Oliveira', email: 'carlos@email.com', pais: 'Brasil', cidade: 'Belo Horizonte', data_cadastro: '2023-04-05', ativo: true },
            { id: 1, nome: 'João Silva', email: 'joao@email.com', pais: 'Brasil', cidade: 'São Paulo', data_cadastro: '2023-01-15', ativo: true },
            { id: 2, nome: 'Maria Santos', email: 'maria@email.com', pais: 'Brasil', cidade: 'Rio de Janeiro', data_cadastro: '2023-02-20', ativo: true }
        ],
        solutionSteps: `
            <p>Passo 1: Começamos selecionando todas as colunas com <code>SELECT *</code></p>
            <p>Passo 2: Especificamos a tabela com <code>FROM clientes</code></p>
            <p>Passo 3: Filtramos apenas clientes do Brasil com <code>WHERE pais = 'Brasil'</code></p>
            <p>Passo 4: Ordenamos os resultados por nome com <code>ORDER BY nome</code></p>
        `
    },
    {
        id: 2,
        title: "JOIN e Agregação - Total de Pedidos",
        difficulty: "medio",
        topics: ["joins", "group-by", "aggregation"],
        points: 20,
        time: 10,
        description: `
            <p>Escreva uma consulta SQL para encontrar o total de pedidos por cliente.</p>
            <p><strong>Requisitos:</strong></p>
            <ul>
                <li>Mostre o nome do cliente</li>
                <li>Calcule o total de pedidos</li>
                <li>Calcule o valor total gasto</li>
                <li>Mostre apenas clientes com mais de 2 pedidos</li>
                <li>Ordene pelo total gasto (decrescente)</li>
            </ul>
        `,
        databaseSchema: `
-- Tabela: clientes
CREATE TABLE clientes (
    id INT PRIMARY KEY,
    nome VARCHAR(100)
);

-- Tabela: pedidos
CREATE TABLE pedidos (
    id INT PRIMARY KEY,
    cliente_id INT,
    valor DECIMAL(10,2),
    data_pedido DATE,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Dados de exemplo:
INSERT INTO clientes VALUES
(1, 'João Silva'),
(2, 'Maria Santos'),
(3, 'Carlos Oliveira');

INSERT INTO pedidos VALUES
(1, 1, 150.00, '2023-01-10'),
(2, 1, 200.00, '2023-01-15'),
(3, 1, 300.00, '2023-02-01'),
(4, 2, 100.00, '2023-01-20'),
(5, 2, 250.00, '2023-02-05'),
(6, 3, 50.00, '2023-01-25');
        `,
        hints: [
            "Use INNER JOIN para combinar as tabelas",
            "Use COUNT() para contar pedidos",
            "Use SUM() para somar valores",
            "Use GROUP BY para agrupar por cliente",
            "Use HAVING para filtrar após agrupamento"
        ],
        solution: `SELECT 
    c.nome,
    COUNT(p.id) as total_pedidos,
    SUM(p.valor) as total_gasto
FROM clientes c
JOIN pedidos p ON c.id = p.cliente_id
GROUP BY c.id, c.nome
HAVING COUNT(p.id) > 2
ORDER BY total_gasto DESC;`,
        expectedResult: [
            { nome: 'João Silva', total_pedidos: 3, total_gasto: 650.00 }
        ],
        solutionSteps: `
            <p>Passo 1: Selecionamos o nome do cliente e usamos funções de agregação</p>
            <p>Passo 2: Fazemos JOIN entre clientes e pedidos usando o cliente_id</p>
            <p>Passo 3: Agrupamos os resultados por cliente com GROUP BY</p>
            <p>Passo 4: Filtramos com HAVING para mostrar apenas mais de 2 pedidos</p>
            <p>Passo 5: Ordenamos pelo total gasto em ordem decrescente</p>
        `
    },
    {
        id: 3,
        title: "Subconsulta - Produtos Não Vendidos",
        difficulty: "dificil",
        topics: ["subqueries", "not-in", "exists"],
        points: 30,
        time: 15,
        description: `
            <p>Encontre todos os produtos que nunca foram vendidos usando uma subconsulta.</p>
            <p><strong>Requisitos:</strong></p>
            <ul>
                <li>Use uma subconsulta com NOT IN</li>
                <li>Mostre nome do produto e preço</li>
                <li>Ordene por preço (decrescente)</li>
            </ul>
        `,
        databaseSchema: `
-- Tabela: produtos
CREATE TABLE produtos (
    id INT PRIMARY KEY,
    nome VARCHAR(100),
    preco DECIMAL(10,2),
    categoria VARCHAR(50)
);

-- Tabela: itens_pedido
CREATE TABLE itens_pedido (
    id INT PRIMARY KEY,
    pedido_id INT,
    produto_id INT,
    quantidade INT,
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

-- Dados de exemplo:
INSERT INTO produtos VALUES
(1, 'Notebook', 3500.00, 'Eletrônicos'),
(2, 'Mouse', 80.00, 'Eletrônicos'),
(3, 'Teclado', 150.00, 'Eletrônicos'),
(4, 'Monitor', 1200.00, 'Eletrônicos'),
(5, 'Webcam', 200.00, 'Eletrônicos');

INSERT INTO itens_pedido VALUES
(1, 101, 1, 1),
(2, 101, 2, 2),
(3, 102, 3, 1),
(4, 103, 1, 1);
        `,
        hints: [
            "Pode usar NOT IN com uma subconsulta",
            "Alternativa: Use NOT EXISTS",
            "A subconsulta deve retornar ids de produtos vendidos"
        ],
        solution: `SELECT 
    nome,
    preco
FROM produtos
WHERE id NOT IN (
    SELECT DISTINCT produto_id 
    FROM itens_pedido
    WHERE produto_id IS NOT NULL
)
ORDER BY preco DESC;`,
        expectedResult: [
            { nome: 'Monitor', preco: 1200.00 },
            { nome: 'Webcam', preco: 200.00 }
        ],
        solutionSteps: `
            <p>Passo 1: Criamos uma subconsulta que retorna todos os IDs de produtos vendidos</p>
            <p>Passo 2: Usamos DISTINCT para evitar duplicatas na subconsulta</p>
            <p>Passo 3: Na consulta principal, usamos NOT IN para excluir produtos vendidos</p>
            <p>Passo 4: Selecionamos nome e preço dos produtos não vendidos</p>
            <p>Passo 5: Ordenamos por preço em ordem decrescente</p>
        `
    },
    {
        id: 4,
        title: "CREATE TABLE - Loja Online",
        difficulty: "medio",
        topics: ["ddl", "data-types", "constraints"],
        points: 25,
        time: 12,
        description: `
            <p>Crie uma tabela para armazenar produtos de uma loja online.</p>
            <p><strong>Requisitos:</strong></p>
            <ul>
                <li>ID como chave primária auto-incremento</li>
                <li>Nome do produto (obrigatório)</li>
                <li>Descrição (texto longo)</li>
                <li>Preço com 2 casas decimais</li>
                <li>Quantidade em estoque (inteiro positivo)</li>
                <li>Categoria com valores fixos</li>
                <li>Data de cadastro (automática)</li>
                <li>Índice no nome para buscas rápidas</li>
            </ul>
        `,
        databaseSchema: `
-- Você vai criar a tabela produtos
-- Use os tipos de dados apropriados
        `,
        hints: [
            "Use AUTO_INCREMENT para o ID",
            "Use DECIMAL para preço",
            "Use ENUM para categoria",
            "Use DEFAULT para data de cadastro",
            "Use INDEX para melhorar performance"
        ],
        solution: `CREATE TABLE produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(200) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    estoque INT UNSIGNED DEFAULT 0,
    categoria ENUM('eletronicos', 'roupas', 'alimentos', 'livros', 'outros') NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_nome (nome),
    INDEX idx_categoria (categoria)
);`,
        solutionSteps: `
            <p>Passo 1: Definimos a chave primária com AUTO_INCREMENT</p>
            <p>Passo 2: Escolhemos VARCHAR para nome (variável) e NOT NULL para obrigatório</p>
            <p>Passo 3: Usamos TEXT para descrição (texto longo)</p>
            <p>Passo 4: DECIMAL(10,2) para preço com precisão</p>
            <p>Passo 5: UNSIGNED para garantir estoque positivo</p>
            <p>Passo 6: ENUM para valores fixos de categoria</p>
            <p>Passo 7: TIMESTAMP DEFAULT para datas automáticas</p>
            <p>Passo 8: Criamos índices para melhorar performance</p>
        `
    },
    {
        id: 5,
        title: "UPDATE com JOIN - Reajuste de Preços",
        difficulty: "medio",
        topics: ["update", "joins", "case"],
        points: 20,
        time: 10,
        description: `
            <p>Faça um reajuste de preços baseado na categoria do produto.</p>
            <p><strong>Requisitos:</strong></p>
            <ul>
                <li>Aumente 10% para eletrônicos</li>
                <li>Aumente 5% para roupas</li>
                <li>Mantenha preço para alimentos</li>
                <li>Apenas produtos com estoque > 0</li>
                <li>Arredonde para 2 casas decimais</li>
            </ul>
        `,
        databaseSchema: `
-- Tabela: produtos
CREATE TABLE produtos (
    id INT PRIMARY KEY,
    nome VARCHAR(100),
    categoria VARCHAR(50),
    preco DECIMAL(10,2),
    estoque INT
);

-- Dados de exemplo:
INSERT INTO produtos VALUES
(1, 'Notebook', 'eletronicos', 3000.00, 10),
(2, 'Camiseta', 'roupas', 50.00, 25),
(3, 'Arroz', 'alimentos', 25.00, 100),
(4, 'Smartphone', 'eletronicos', 2000.00, 0);
        `,
        hints: [
            "Use UPDATE com SET",
            "Use CASE WHEN para condições diferentes",
            "Use ROUND para arredondar",
            "Filtre com WHERE antes de atualizar"
        ],
        solution: `UPDATE produtos 
SET preco = ROUND(
    CASE 
        WHEN categoria = 'eletronicos' THEN preco * 1.10
        WHEN categoria = 'roupas' THEN preco * 1.05
        ELSE preco
    END, 2)
WHERE estoque > 0;`,
        solutionSteps: `
            <p>Passo 1: Usamos UPDATE na tabela produtos</p>
            <p>Passo 2: Definimos a nova fórmula com CASE WHEN</p>
            <p>Passo 3: Multiplicamos por 1.10 para 10% de aumento</p>
            <p>Passo 4: Multiplicamos por 1.05 para 5% de aumento</p>
            <p>Passo 5: Mantemos o mesmo preço para outras categorias</p>
            <p>Passo 6: Usamos ROUND para arredondar para 2 casas</p>
            <p>Passo 7: Aplicamos apenas para produtos com estoque</p>
        `
    }
];

// Estado da aplicação
let appState = {
    currentExercise: null,
    currentIndex: 0,
    userPoints: parseInt(localStorage.getItem('mysql_points')) || 0,
    completedExercises: JSON.parse(localStorage.getItem('mysql_completed')) || [],
    userStats: JSON.parse(localStorage.getItem('mysql_stats')) || {
        totalTime: 0,
        totalExercises: 0
    },
    filter: {
        difficulty: 'all',
        topic: 'all',
        status: 'all',
        search: ''
    },
    sortBy: 'difficulty'
};

<!-- Inicialização -->
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('exercicios-grid')) {
        initExercisesPage();
        loadExercises();
        updateStats();
        setupEventListeners();
        setupCodeEditor();
    }
});

// Inicializar página
function initExercisesPage() {
    // Atualizar pontuação do usuário
    document.getElementById('user-score').innerHTML = 
        `<i class="fas fa-trophy"></i> ${appState.userPoints} pontos`;
    
    // Configurar botão de reset
    document.getElementById('reset-progress').addEventListener('click', resetProgress);
}

// Carregar exercícios no grid
function loadExercises() {
    const grid = document.getElementById('exercicios-grid');
    grid.innerHTML = '';
    
    let exercises = [...exercisesData];
    
    // Aplicar filtros
    exercises = applyFilters(exercises);
    
    // Aplicar ordenação
    exercises = applySorting(exercises);
    
    // Contar exercícios
    document.getElementById('exercises-count').textContent = 
        `Mostrando ${exercises.length} de ${exercisesData.length} exercícios`;
    
    // Criar cards
    exercises.forEach((exercise, index) => {
        const card = createExerciseCard(exercise);
        grid.appendChild(card);
    });
}

// Criar card de exercício
function createExerciseCard(exercise) {
    const isCompleted = appState.completedExercises.includes(exercise.id);
    const pointsEarned = isCompleted ? exercise.points : 0;
    
    const card = document.createElement('div');
    card.className = `exercise-card ${isCompleted ? 'completed' : ''}`;
    card.dataset.id = exercise.id;
    card.dataset.difficulty = exercise.difficulty;
    
    card.innerHTML = `
        <div class="exercise-card-header">
            <h3>${exercise.title}</h3>
            <div class="exercise-meta">
                <span class="exercise-points">${exercise.points} pts</span>
                <span class="exercise-difficulty ${exercise.difficulty}">
                    ${exercise.difficulty.toUpperCase()}
                </span>
            </div>
        </div>
        
        <div class="exercise-topics">
            ${exercise.topics.map(topic => 
                `<span class="topic-tag">${topic}</span>`
            ).join('')}
        </div>
        
        <div class="exercise-description">
            <p>${exercise.description.substring(0, 100)}...</p>
        </div>
        
        <div class="exercise-progress">
            <div class="progress-indicator ${isCompleted ? 'completed' : ''}">
                <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-clock'}"></i>
                ${isCompleted ? 'Concluído' : 'Pendente'}
            </div>
            <div class="exercise-actions">
                <button class="btn btn-sm btn-primary" onclick="startExercise(${exercise.id})">
                    <i class="fas fa-play"></i> Iniciar
                </button>
                ${isCompleted ? `
                    <button class="btn btn-sm btn-success" onclick="reviewExercise(${exercise.id})">
                        <i class="fas fa-redo"></i> Revisar
                    </button>
                ` : ''}
            </div>
        </div>
    `;
    
    card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
            startExercise(exercise.id);
        }
    });
    
    return card;
}

// Aplicar filtros
function applyFilters(exercises) {
    return exercises.filter(exercise => {
        // Filtro por dificuldade
        if (appState.filter.difficulty !== 'all' && 
            exercise.difficulty !== appState.filter.difficulty) {
            return false;
        }
        
        // Filtro por tópico
        if (appState.filter.topic !== 'all' && 
            !exercise.topics.includes(appState.filter.topic)) {
            return false;
        }
        
        // Filtro por status
        if (appState.filter.status !== 'all') {
            const isCompleted = appState.completedExercises.includes(exercise.id);
            if (appState.filter.status === 'completed' && !isCompleted) return false;
            if (appState.filter.status === 'pending' && isCompleted) return false;
        }
        
        // Filtro por busca
        if (appState.filter.search) {
            const searchLower = appState.filter.search.toLowerCase();
            const inTitle = exercise.title.toLowerCase().includes(searchLower);
            const inDesc = exercise.description.toLowerCase().includes(searchLower);
            const inTopics = exercise.topics.some(topic => 
                topic.toLowerCase().includes(searchLower)
            );
            if (!inTitle && !inDesc && !inTopics) return false;
        }
        
        return true;
    });
}

// Aplicar ordenação
function applySorting(exercises) {
    return exercises.sort((a, b) => {
        switch(appState.sortBy) {
            case 'points':
                return b.points - a.points;
            case 'alphabetical':
                return a.title.localeCompare(b.title);
            case 'difficulty':
            default:
                const difficultyOrder = { 'facil': 1, 'medio': 2, 'dificil': 3 };
                return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        }
    });
}

// Configurar event listeners
function setupEventListeners() {
    // Filtros
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const filterType = this.parentElement.parentElement.querySelector('h3').textContent;
            
            if (filterType.includes('Dificuldade')) {
                appState.filter.difficulty = this.dataset.filter;
            } else if (filterType.includes('Tópico')) {
                appState.filter.topic = this.dataset.topic;
            } else if (filterType.includes('Status')) {
                appState.filter.status = this.dataset.status;
            }
            
            updateFilterButtons();
            loadExercises();
        });
    });
    
    // Busca
    const searchInput = document.getElementById('search-exercises');
    searchInput.addEventListener('input', function() {
        appState.filter.search = this.value;
        loadExercises();
    });
    
    document.getElementById('clear-search').addEventListener('click', function() {
        searchInput.value = '';
        appState.filter.search = '';
        loadExercises();
    });
    
    // Ordenação
    document.getElementById('sort-exercises').addEventListener('change', function() {
        appState.sortBy = this.value;
        loadExercises();
    });
    
    // Atalhos de teclado
    document.addEventListener('keydown', function(e) {
        const modal = document.getElementById('exercise-modal');
        if (modal.style.display === 'flex') {
            if (e.ctrlKey && e.key === 'Enter') {
                executeExercise();
            }
            if (e.key === 'Escape') {
                closeExerciseModal();
            }
            if (e.key === 'ArrowLeft' && !e.ctrlKey) {
                prevExercise();
            }
            if (e.key === 'ArrowRight' && !e.ctrlKey) {
                nextExercise();
            }
        }
    });
}

// Atualizar botões de filtro
function updateFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Ativar botão de dificuldade
    const difficultyBtn = document.querySelector(`.filter-btn[data-filter="${appState.filter.difficulty}"]`);
    if (difficultyBtn) difficultyBtn.classList.add('active');
    
    // Ativar botão de tópico
    const topicBtn = document.querySelector(`.filter-btn[data-topic="${appState.filter.topic}"]`);
    if (topicBtn) topicBtn.classList.add('active');
    
    // Ativar botão de status
    const statusBtn = document.querySelector(`.filter-btn[data-status="${appState.filter.status}"]`);
    if (statusBtn) statusBtn.classList.add('active');
}

// Atualizar estatísticas
function updateStats() {
    document.getElementById('completed-count').textContent = 
        appState.completedExercises.length;
    document.getElementById('total-points').textContent = 
        appState.userPoints;
    document.getElementById('total-time').textContent = 
        appState.userStats.totalTime;
    
    document.getElementById('user-score').innerHTML = 
        `<i class="fas fa-trophy"></i> ${appState.userPoints} pontos`;
}

// Resetar progresso
function resetProgress() {
    if (confirm('Tem certeza que deseja resetar todo o seu progresso?')) {
        appState.userPoints = 0;
        appState.completedExercises = [];
        appState.userStats = { totalTime: 0, totalExercises: 0 };
        
        localStorage.setItem('mysql_points', '0');
        localStorage.setItem('mysql_completed', '[]');
        localStorage.setItem('mysql_stats', JSON.stringify(appState.userStats));
        
        updateStats();
        loadExercises();
        
        showNotification('Progresso resetado com sucesso!', 'success');
    }
}

// Iniciar exercício
function startExercise(exerciseId) {
    const exercise = exercisesData.find(e => e.id === exerciseId);
    if (!exercise) return;
    
    appState.currentExercise = exercise;
    appState.currentIndex = exercisesData.findIndex(e => e.id === exerciseId);
    
    openExerciseModal();
}

// Revisar exercício
function reviewExercise(exerciseId) {
    startExercise(exerciseId);
}

// Abrir modal de exercício
function openExerciseModal() {
    if (!appState.currentExercise) return;
    
    const exercise = appState.currentExercise;
    const modal = document.getElementById('exercise-modal');
    
    // Atualizar conteúdo
    document.getElementById('exercise-title').textContent = exercise.title;
    
    document.getElementById('exercise-meta').innerHTML = `
        <span class="difficulty-badge ${exercise.difficulty}">
            ${exercise.difficulty.toUpperCase()}
        </span>
        <span class="exercise-points">${exercise.points} pontos</span>
        <span class="exercise-time"><i class="fas fa-clock"></i> ${exercise.time} min</span>
    `;
    
    document.getElementById('exercise-description').innerHTML = exercise.description;
    document.getElementById('database-schema').textContent = exercise.databaseSchema;
    
    // Dicas
    const hintsList = document.getElementById('exercise-hints');
    hintsList.innerHTML = exercise.hints.map(hint => 
        `<li>${hint}</li>`
    ).join('');
    
    // Atualizar progresso
    document.getElementById('current-exercise').textContent = appState.currentIndex + 1;
    document.getElementById('total-exercises').textContent = exercisesData.length;
    document.getElementById('progress-fill').style.width = 
        `${((appState.currentIndex) / exercisesData.length) * 100}%`;
    
    // Limpar editor e resultados
    document.getElementById('code-editor').textContent = 
        '-- Digite seu código SQL aqui\n-- Use Ctrl+Enter para executar';
    
    document.getElementById('exercise-results').innerHTML = `
        <div class="empty-results">
            <i class="fas fa-code"></i>
            <p>Execute o código para ver os resultados</p>
        </div>
    `;
    
    document.getElementById('exercise-feedback').innerHTML = '';
    
    // Atualizar botões de navegação
    document.querySelector('.modal-actions button[onclick="prevExercise()"]').disabled = 
        appState.currentIndex === 0;
    
    // Mostrar modal
    modal.style.display = 'flex';
    
    // Destacar código
    hljs.highlightAll();
    
    // Focar no editor
    setTimeout(() => {
        document.getElementById('code-editor').focus();
    }, 100);
}

// Fechar modal
function closeExerciseModal() {
    document.getElementById('exercise-modal').style.display = 'none';
}

// Navegação entre exercícios
function prevExercise() {
    if (appState.currentIndex > 0) {
        appState.currentIndex--;
        appState.currentExercise = exercisesData[appState.currentIndex];
        openExerciseModal();
    }
}

function nextExercise() {
    if (appState.currentIndex < exercisesData.length - 1) {
        appState.currentIndex++;
        appState.currentExercise = exercisesData[appState.currentIndex];
        openExerciseModal();
    }
}

// Configurar editor de código
function setupCodeEditor() {
    const editor = document.getElementById('code-editor');
    
    // Auto-indent
    editor.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            document.execCommand('insertText', false, '    ');
        }
        
        // Auto-complete parênteses e aspas
        if (e.key === '(') {
            e.preventDefault();
            document.execCommand('insertText', false, '()');
            const range = document.getSelection().getRangeAt(0);
            range.setStart(range.startContainer, range.startOffset - 1);
            range.setEnd(range.startContainer, range.startOffset - 1);
        }
        
        if (e.key === "'") {
            e.preventDefault();
            document.execCommand('insertText', false, "''");
            const range = document.getSelection().getRangeAt(0);
            range.setStart(range.startContainer, range.startOffset - 1);
            range.setEnd(range.startContainer, range.startOffset - 1);
        }
    });
    
    // Realce de sintaxe em tempo real
    editor.addEventListener('input', function() {
        hljs.highlightElement(this);
    });
}

// Formatar código
function formatCode() {
    const editor = document.getElementById('code-editor');
    let code = editor.textContent;
    
    // Formatação básica (em produção use uma biblioteca como sql-formatter)
    code = code
        .replace(/\b(SELECT|FROM|WHERE|JOIN|ON|GROUP BY|HAVING|ORDER BY|INSERT|UPDATE|DELETE|CREATE TABLE)\b/gi, '\n$1')
        .replace(/,(\s*[a-zA-Z])/g, ',\n    $1')
        .replace(/\(/g, '(\n    ')
        .replace(/\)/g, '\n)');
    
    editor.textContent = code;
    hljs.highlightElement(editor);
    
    showNotification('Código formatado!', 'info');
}

// Limpar editor
function clearEditor() {
    if (confirm('Limpar todo o código?')) {
        document.getElementById('code-editor').textContent = 
            '-- Digite seu código SQL aqui';
        hljs.highlightElement(document.getElementById('code-editor'));
    }
}

// Carregar template
function loadTemplate() {
    const exercise = appState.currentExercise;
    if (!exercise) return;
    
    let template = '';
    
    if (exercise.id === 1) {
        template = `SELECT * FROM clientes WHERE pais = 'Brasil';`;
    } else if (exercise.id === 2) {
        template = `SELECT 
    c.nome,
    COUNT(p.id) as total_pedidos,
    SUM(p.valor) as total_gasto
FROM clientes c
JOIN pedidos p ON c.id = p.cliente_id
GROUP BY c.id, c.nome;`;
    } else if (exercise.id === 3) {
        template = `SELECT 
    nome,
    preco
FROM produtos
WHERE id NOT IN (
    SELECT produto_id 
    FROM itens_pedido
);`;
    }
    
    if (template) {
        document.getElementById('code-editor').textContent = template;
        hljs.highlightElement(document.getElementById('code-editor'));
        showNotification('Template carregado!', 'info');
    }
}

// Executar exercício
function executeExercise() {
    const codeElement = document.getElementById('code-editor');
    const resultsContainer = document.getElementById('exercise-results');
    const feedbackContainer = document.getElementById('exercise-feedback');
    const executionTimeElement = document.getElementById('execution-time');
    const rowsCountElement = document.getElementById('rows-count');
    
    // Validações iniciais
    if (!codeElement) {
        console.error('Elemento do editor de código não encontrado');
        return;
    }
    
    const code = codeElement.textContent.trim();
    
    // Limpar resultados anteriores
    resultsContainer.innerHTML = '';
    feedbackContainer.innerHTML = '';
    
    if (!code) {
        showError('Por favor, digite uma consulta SQL para executar.');
        return;
    }
    
    // Iniciar contagem de tempo
    const startTime = performance.now();
    
    try {
        // Verificar se há um exercício atual
        if (!appState || !appState.currentExercise) {
            throw new Error('Nenhum exercício selecionado');
        }
        
        const exercise = appState.currentExercise;
        const upperCode = code.toUpperCase();
        
        // Validar consultas SQL perigosas em ambiente de produção
        if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
            const dangerousKeywords = ['DROP', 'TRUNCATE', 'DELETE FROM', 'ALTER TABLE'];
            const hasDangerousKeyword = dangerousKeywords.some(keyword => 
                upperCode.includes(keyword) && 
                !upperCode.includes('-- SAFE') // Permite pular a verificação com um comentário especial
            );
            
            if (hasDangerousKeyword) {
                throw new Error('Operações que modificam a estrutura dos dados não são permitidas neste ambiente.');
            }
        }
        
        // Verificar tipo de comando SQL
        if (upperCode.startsWith('CREATE TABLE')) {
            validateCreateTable(code);
            showSuccess('Tabela criada com sucesso!', 'Sua sintaxe CREATE TABLE está correta.');
            rowsCountElement.textContent = 'Tabela criada';
            
        } else if (upperCode.startsWith('SELECT')) {
            if (!exercise.expectedResult) {
                throw new Error('Nenhum resultado esperado definido para este exercício.');
            }
            
            displayResults(exercise.expectedResult, resultsContainer);
            rowsCountElement.textContent = `${exercise.expectedResult.length} linha${exercise.expectedResult.length !== 1 ? 's' : ''}`;
            showSuccess('Consulta executada com sucesso!');
            
        } else if (upperCode.startsWith('INSERT') || upperCode.startsWith('UPDATE') || upperCode.startsWith('DELETE')) {
            // Simular operações DML
            const rowCount = Math.floor(Math.random() * 5) + 1; // Número aleatório de linhas afetadas
            showSuccess(
                'Operação concluída com sucesso!', 
                `${rowCount} linha${rowCount !== 1 ? 's' : ''} afetada${rowCount !== 1 ? 's' : ''}.`
            );
            rowsCountElement.textContent = `${rowCount} linha${rowCount !== 1 ? 's' : ''} afetada${rowCount !== 1 ? 's' : ''}`;
            
        } else {
            throw new Error('Tipo de comando SQL não suportado. Use SELECT, INSERT, UPDATE, DELETE ou CREATE TABLE.');
        }
        
        // Atualizar tempo de execução
        const endTime = performance.now();
        const executionTime = Math.round(endTime - startTime);
        executionTimeElement.textContent = `${executionTime}ms`;
        
    } catch (error) {
        handleExecutionError(error, resultsContainer, feedbackContainer);
        executionTimeElement.textContent = 'Erro';
        rowsCountElement.textContent = '0 linhas';
    }
    
    // Funções auxiliares
    function validateCreateTable(sql) {
        if (!/CREATE\s+TABLE\b/i.test(sql)) {
            throw new Error('Sintaxe CREATE TABLE inválida: palavra-chave CREATE TABLE não encontrada');
        }
        
        if (!/\([^)]*\)/g.test(sql)) {
            throw new Error('Sintaxe CREATE TABLE inválida: parênteses não encontrados');
        }
        
        // Verificar se há pelo menos uma definição de coluna
        const columnDefinitions = sql.match(/\(([^)]*)\)/)[1].trim();
        if (!columnDefinitions) {
            throw new Error('Sintaxe CREATE TABLE inválida: nenhuma coluna definida');
        }
    }
    
    function showSuccess(title, message = '') {
        feedbackContainer.innerHTML = `
            <div class="feedback-success">
                <i class="fas fa-check-circle"></i>
                <strong>${title}</strong>
                ${message ? `<p>${message}</p>` : ''}
            </div>
        `;
    }
    
    function showError(message) {
        feedbackContainer.innerHTML = `
            <div class="feedback-error">
                <i class="fas fa-exclamation-circle"></i>
                <strong>Erro:</strong> ${message}
            </div>
        `;
    }
    
    function handleExecutionError(error, resultsContainer, feedbackContainer) {
        console.error('Erro na execução do SQL:', error);
        
        const errorMessage = error.message || 'Ocorreu um erro desconhecido';
        
        resultsContainer.innerHTML = `
            <div class="query-error">
                <i class="fas fa-exclamation-triangle"></i>
                <h4>Erro na execução:</h4>
                <div class="error-details">
                    <pre>${escapeHtml(errorMessage)}</pre>
                    ${error.stack ? `<details class="error-stack">
                        <summary>Detalhes técnicos</summary>
                        <pre>${escapeHtml(error.stack)}</pre>
                    </details>` : ''}
                </div>
            </div>
        `;
        
        feedbackContainer.innerHTML = `
            <div class="feedback-error">
                <i class="fas fa-times-circle"></i>
                <strong>Erro na execução:</strong> ${escapeHtml(errorMessage.split('\n')[0])}
            </div>
        `;
    }
    
    function escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
}

// Mostrar resultados em tabela
function displayResults(data, container) {
    if (!data || data.length === 0) {
        container.innerHTML = '<p class="no-results">Nenhum resultado encontrado.</p>';
        return;
    }
    
    const headers = Object.keys(data[0]);
    
    let html = '<table class="results-table">';
    
    // Cabeçalho
    html += '<thead><tr>';
    headers.forEach(header => {
        html += `<th>${header}</th>`;
    });
    html += '</tr></thead>';
    
    // Corpo
    html += '<tbody>';
    data.forEach(row => {
        html += '<tr>';
        headers.forEach(header => {
            const value = row[header];
            html += `<td>${value !== null ? value : 'NULL'}</td>`;
        });
        html += '</tr>';
    });
    html += '</tbody></table>';
    
    container.innerHTML = html;
}

// Mostrar solução
function showSolution() {
    const exercise = appState.currentExercise;
    if (!exercise || !exercise.solution) return;
    
    document.getElementById('solution-code').textContent = exercise.solution;
    document.getElementById('solution-steps').innerHTML = exercise.solutionSteps;
    
    // Mostrar modal
    document.getElementById('solution-modal').style.display = 'flex';
    
    // Destacar código
    hljs.highlightAll();
}

// Fechar modal de solução
function closeSolutionModal() {
    document.getElementById('solution-modal').style.display = 'none';
}

// Aplicar solução
function applySolution() {
    const solution = document.getElementById('solution-code').textContent;
    document.getElementById('code-editor').textContent = solution;
    hljs.highlightElement(document.getElementById('code-editor'));
    
    closeSolutionModal();
    showNotification('Solução aplicada ao editor!', 'success');
}

// Submeter exercício
function submitExercise() {
    const exercise = appState.currentExercise;
    const userCode = document.getElementById('code-editor').textContent.trim();
    
    if (!userCode) {
        showNotification('Escreva algum código primeiro!', 'warning');
        return;
    }
    
    // Verificação simples (em produção seria mais complexa)
    let isCorrect = false;
    let score = 0;
    
    if (exercise.id === 1) {
        // Exercício 1: Clientes do Brasil
        isCorrect = userCode.includes("pais = 'Brasil'") || 
                    userCode.includes("pais='Brasil'") ||
                    userCode.toLowerCase().includes("where pais = 'brasil'");
    } else if (exercise.id === 2) {
        // Exercício 2: JOIN e agregação
        isCorrect = userCode.includes('JOIN') && 
                   (userCode.includes('COUNT') || userCode.includes('SUM')) &&
                   userCode.includes('GROUP BY');
    } else if (exercise.id === 3) {
        // Exercício 3: Subconsulta
        isCorrect = userCode.includes('NOT IN') || userCode.includes('NOT EXISTS');
    } else if (exercise.id === 4) {
        // Exercício 4: CREATE TABLE
        isCorrect = userCode.includes('CREATE TABLE') &&
                   userCode.includes('AUTO_INCREMENT') &&
                   userCode.includes('DECIMAL');
    } else if (exercise.id === 5) {
        // Exercício 5: UPDATE com CASE
        isCorrect = userCode.includes('UPDATE') &&
                   (userCode.includes('CASE WHEN') || userCode.includes('CASE'));
    }
    
    if (isCorrect) {
        score = exercise.points;
        
        // Adicionar pontos se ainda não completou
        if (!appState.completedExercises.includes(exercise.id)) {
            appState.userPoints += score;
            appState.completedExercises.push(exercise.id);
            appState.userStats.totalTime += exercise.time;
            appState.userStats.totalExercises++;
            
            // Salvar no localStorage
            localStorage.setItem('mysql_points', appState.userPoints.toString());
            localStorage.setItem('mysql_completed', JSON.stringify(appState.completedExercises));
            localStorage.setItem('mysql_stats', JSON.stringify(appState.userStats));
            
            // Atualizar estatísticas
            updateStats();
        }
        
        showNotification(
            `✅ Exercício concluído! +${score} pontos`, 
            'success'
        );
        
        // Atualizar feedback
        document.getElementById('exercise-feedback').innerHTML = `
            <div class="feedback-correct">
                <i class="fas fa-check-circle"></i>
                <strong>Parabéns! Sua solução está correta.</strong>
                <p>Você ganhou ${score} pontos!</p>
                <p>Tempo estimado: ${exercise.time} minutos</p>
            </div>
        `;
        
    } else {
        showNotification(
            '❌ Ainda não está correto. Tente novamente ou veja a solução.',
            'error'
        );
        
        document.getElementById('exercise-feedback').innerHTML = `
            <div class="feedback-incorrect">
                <i class="fas fa-times-circle"></i>
                <strong>Sua solução precisa de ajustes.</strong>
                <p>Revise os requisitos e tente novamente.</p>
                <button class="btn btn-sm" onclick="showSolution()">
                    <i class="fas fa-lightbulb"></i> Ver Solução
                </button>
            </div>
        `;
    }
}

// Marcar como concluído
function markAsCompleted() {
    const exercise = appState.currentExercise;
    
    if (!appState.completedExercises.includes(exercise.id)) {
        appState.userPoints += exercise.points;
        appState.completedExercises.push(exercise.id);
        
        localStorage.setItem('mysql_points', appState.userPoints.toString());
        localStorage.setItem('mysql_completed', JSON.stringify(appState.completedExercises));
        
        updateStats();
        
        showNotification(
            `Exercício marcado como concluído! +${exercise.points} pontos`, 
            'success'
        );
    } else {
        showNotification('Exercício já foi concluído!', 'info');
    }
}

// Mostrar notificação
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'}-circle"></i>
        <span>${message}</span>
    `;
    
    // Adicionar ao corpo
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Estilos para notificações (adicionar ao CSS)
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: white;
        border-radius: var(--radius);
        box-shadow: var(--shadow-lg);
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 9999;
        transform: translateX(100%);
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .notification.success {
        border-left: 4px solid var(--success);
        background: #d4edda;
        color: #155724;
    }
    
    .notification.error {
        border-left: 4px solid var(--danger);
        background: #f8d7da;
        color: #721c24;
    }
    
    .notification.info {
        border-left: 4px solid var(--primary);
        background: #d1ecf1;
        color: #0c5460;
    }
    
    .notification.warning {
        border-left: 4px solid var(--warning);
        background: #fff3cd;
        color: #856404;
    }
`;

document.head.appendChild(notificationStyle);

// Adicionar mais exercícios automaticamente
function addMoreExercises() {
    // Exercício 6: DELETE com subconsulta
    exercisesData.push({
        id: 6,
        title: "DELETE com Subconsulta - Produtos sem Estoque",
        difficulty: "medio",
        topics: ["delete", "subqueries"],
        points: 25,
        time: 12,
        description: `
            <p>Remova todos os produtos que estão sem estoque há mais de 6 meses.</p>
            <p><strong>Requisitos:</strong></p>
            <ul>
                <li>Use DELETE com subconsulta</li>
                <li>Verifique última atualização</li>
                <li>Confirme que estoque = 0</li>
                <li>Use transação para segurança</li>
            </ul>
        `,
        databaseSchema: `
-- Tabela: produtos
CREATE TABLE produtos (
    id INT PRIMARY KEY,
    nome VARCHAR(100),
    estoque INT,
    ultima_atualizacao DATE,
    data_exclusao DATE
);
        `,
        hints: [
            "Use DELETE FROM produtos WHERE...",
            "Combine condições com AND",
            "Use DATE_SUB para calcular 6 meses atrás",
            "Considere usar BEGIN/COMMIT"
        ],
        solution: `BEGIN;
DELETE FROM produtos 
WHERE estoque = 0 
AND ultima_atualizacao < DATE_SUB(CURDATE(), INTERVAL 6 MONTH);
COMMIT;`,
        solutionSteps: `
            <p>Passo 1: Iniciamos uma transação com BEGIN</p>
            <p>Passo 2: Usamos DELETE para remover registros</p>
            <p>Passo 3: Filtramos produtos com estoque zero</p>
            <p>Passo 4: Verificamos última atualização há mais de 6 meses</p>
            <p>Passo 5: Confirmamos a transação com COMMIT</p>
        `
    });

    // Exercício 7: Funções de Janela
    exercisesData.push({
        id: 7,
        title: "Funções de Janela - Ranking de Vendas",
        difficulty: "dificil",
        topics: ["window-functions", "ranking"],
        points: 40,
        time: 20,
        description: `
            <p>Crie um ranking de vendedores por mês usando funções de janela.</p>
            <p><strong>Requisitos:</strong></p>
            <ul>
                <li>Calcule total de vendas por vendedor/mês</li>
                <li>Use ROW_NUMBER para ranking</li>
                <li>Mostre top 3 por mês</li>
                <li>Calcule variação mensal</li>
            </ul>
        `,
        databaseSchema: `
-- Tabela: vendas
CREATE TABLE vendas (
    id INT PRIMARY KEY,
    vendedor_id INT,
    valor DECIMAL(10,2),
    data_venda DATE
);
        `,
        hints: [
            "Use OVER() com PARTITION BY mês",
            "ROW_NUMBER() cria o ranking",
            "LAG() calcula variação",
            "DATE_FORMAT extrai mês/ano"
        ],
        solution: `WITH vendas_mensais AS (
    SELECT 
        vendedor_id,
        DATE_FORMAT(data_venda, '%Y-%m') as mes,
        SUM(valor) as total_vendas
    FROM vendas
    GROUP BY vendedor_id, DATE_FORMAT(data_venda, '%Y-%m')
)
SELECT 
    mes,
    vendedor_id,
    total_vendas,
    ROW_NUMBER() OVER(PARTITION BY mes ORDER BY total_vendas DESC) as ranking,
    total_vendas - LAG(total_vendas) OVER(PARTITION BY vendedor_id ORDER BY mes) as variacao
FROM vendas_mensais
QUALIFY ranking <= 3;`,
        solutionSteps: `
            <p>Passo 1: Criamos CTE com vendas agrupadas por mês/vendedor</p>
            <p>Passo 2: Usamos DATE_FORMAT para extrair mês e ano</p>
            <p>Passo 3: Aplicamos ROW_NUMBER com PARTITION BY mês</p>
            <p>Passo 4: LAG calcula diferença do mês anterior</p>
            <p>Passo 5: QUALIFY filtra apenas top 3 por mês</p>
        `
    });
}