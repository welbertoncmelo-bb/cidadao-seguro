CREATE DATABASE cidadao_seguro;
USE cidadao_seguro;

-- ============================
-- Tabela Cidadao
-- ============================

CREATE TABLE cidadao (
    id_cidadao INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    email VARCHAR(100),
    telefone VARCHAR(20),
    endereco VARCHAR(200),
    data_nascimento DATE
);

-- ============================
-- Tabela Agente
-- ============================

CREATE TABLE agente (
    id_agente INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    email VARCHAR(100),
    telefone VARCHAR(20),
    matricula VARCHAR(30) NOT NULL UNIQUE,
    cargo VARCHAR(50),
    turno VARCHAR(30)
);

-- ============================
-- Tabela Bairro
-- ============================

CREATE TABLE bairro (
    id_bairro INT AUTO_INCREMENT PRIMARY KEY,
    nome_bairro VARCHAR(100) NOT NULL,
    zona VARCHAR(30),
    populacao_estimada INT,
    observacoes TEXT
);

-- ============================
-- Tabela Ocorrencia
-- ============================

CREATE TABLE ocorrencia (
    id_ocorrencia INT AUTO_INCREMENT PRIMARY KEY,

    id_cidadao INT NOT NULL,
    id_agente INT NOT NULL,
    id_bairro INT NOT NULL,

    tipo_ocorrencia VARCHAR(100),
    descricao TEXT,
    data_hora DATETIME,
    status_ VARCHAR(40),

    CONSTRAINT fk_ocorrencia_cidadao
        FOREIGN KEY (id_cidadao)
        REFERENCES cidadao(id_cidadao),

    CONSTRAINT fk_ocorrencia_agente
        FOREIGN KEY (id_agente)
        REFERENCES agente(id_agente),

    CONSTRAINT fk_ocorrencia_bairro
        FOREIGN KEY (id_bairro)
        REFERENCES bairro(id_bairro)
);