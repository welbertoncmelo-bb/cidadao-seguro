const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "cidadao_seguro"
});

class Pessoa {

    constructor(nome, cpf, email, telefone) {
        this.nome = nome;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
    }

}

//========================
// CIDADÃO
//========================

class Cidadao extends Pessoa {

    constructor(nome, cpf, email, telefone, endereco, data_nascimento) {

        super(nome, cpf, email, telefone);

        this.endereco = endereco;
        this.data_nascimento = data_nascimento;
    }

    cadastrar(callback) {

        const sql = `
        INSERT INTO cidadao
        (nome, cpf, email, telefone, endereco, data_nascimento)
        VALUES (?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [

            this.nome,
            this.cpf,
            this.email,
            this.telefone,
            this.endereco,
            this.data_nascimento

        ], callback);

    }
    static listar(callback) {

        const sql = `
        SELECT *
        FROM cidadao
        ORDER BY nome
    `;

        conexao.query(sql, callback);

    }
    atualizar(id, callback) {
        const sql = `UPDATE cidadao SET nome=?, cpf=?, email=?, telefone=?, endereco=?, data_nascimento=? WHERE id_cidadao=?`;
        conexao.query(sql, [this.nome, this.cpf, this.email, this.telefone, this.endereco, this.data_nascimento, id], callback);
    }
    static excluir(id, callback) {
        const sql = `DELETE FROM cidadao WHERE id_cidadao=?`;
        conexao.query(sql, [id], callback);
    }

}

//========================
// AGENTE
//========================

class Agente extends Pessoa {

    constructor(nome, cpf, email, telefone, matricula, cargo, turno) {

        super(nome, cpf, email, telefone);

        this.matricula = matricula;
        this.cargo = cargo;
        this.turno = turno;

    }

    cadastrar(callback) {

        const sql = `
        INSERT INTO agente
        (nome, cpf, email, telefone, matricula, cargo, turno)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [

            this.nome,
            this.cpf,
            this.email,
            this.telefone,
            this.matricula,
            this.cargo,
            this.turno

        ], callback);

    }
    static listar(callback) {

        const sql = `
        SELECT *
        FROM agente
        ORDER BY nome
    `;

        conexao.query(sql, callback);

    }
    atualizar(id, callback) {
        const sql = `UPDATE agente SET nome=?, cpf=?, email=?, telefone=?, matricula=?, cargo=?, turno=? WHERE id_agente=?`;
        conexao.query(sql, [this.nome, this.cpf, this.email, this.telefone, this.matricula, this.cargo, this.turno, id], callback);
    }
    static excluir(id, callback) {
        const sql = `DELETE FROM agente WHERE id_agente=?`;
        conexao.query(sql, [id], callback);
    }

}

//========================
// BAIRRO
//========================

class Bairro {

    constructor(nome_bairro, zona, populacao_estimada, observacoes) {

        this.nome_bairro = nome_bairro;
        this.zona = zona;
        this.populacao_estimada = populacao_estimada;
        this.observacoes = observacoes;

    }

    cadastrar(callback) {

        const sql = `
        INSERT INTO bairro
        (nome_bairro, zona, populacao_estimada, observacoes)
        VALUES (?, ?, ?, ?)
        `;

        conexao.query(sql, [

            this.nome_bairro,
            this.zona,
            this.populacao_estimada,
            this.observacoes

        ], callback);

    }
    static listar(callback) {

        const sql = `
        SELECT *
        FROM bairro
        ORDER BY nome_bairro
    `;

        conexao.query(sql, callback);

    }
    atualizar(id, callback) {
        const sql = `UPDATE bairro SET nome_bairro=?, zona=?, populacao_estimada=?, observacoes=? WHERE id_bairro=?`;
        conexao.query(sql, [this.nome_bairro, this.zona, this.populacao_estimada, this.observacoes, id], callback);
    }
    static excluir(id, callback) {
        const sql = `DELETE FROM bairro WHERE id_bairro=?`;
        conexao.query(sql, [id], callback);
    }

}

//========================
// OCORRÊNCIA
//========================

class Ocorrencia {

    constructor(
        id_cidadao,
        id_agente,
        id_bairro,
        tipo_ocorrencia,
        descricao,
        data_hora,
        status_
    ) {

        this.id_cidadao = id_cidadao;
        this.id_agente = id_agente;
        this.id_bairro = id_bairro;
        this.tipo_ocorrencia = tipo_ocorrencia;
        this.descricao = descricao;
        this.data_hora = data_hora;
        this.status_ = status_;

    }

    cadastrar(callback) {

        const sql = `
        INSERT INTO ocorrencia
        (
            id_cidadao,
            id_agente,
            id_bairro,
            tipo_ocorrencia,
            descricao,
            data_hora,
            status_
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [

            this.id_cidadao,
            this.id_agente,
            this.id_bairro,
            this.tipo_ocorrencia,
            this.descricao,
            this.data_hora,
            this.status_

        ], callback);

    }
    static listar(callback) {

        const sql = `

    SELECT

        o.id_ocorrencia,

        c.nome AS cidadao,

        a.nome AS agente,

        b.nome_bairro,

        o.tipo_ocorrencia,

        o.status_,

        o.data_hora

    FROM ocorrencia o

    INNER JOIN cidadao c
        ON c.id_cidadao=o.id_cidadao

    INNER JOIN agente a
        ON a.id_agente=o.id_agente

    INNER JOIN bairro b
        ON b.id_bairro=o.id_bairro

    ORDER BY o.id_ocorrencia DESC

    `;

        conexao.query(sql, callback);

    }
    atualizar(id, callback) {
        const sql = `UPDATE ocorrencia SET id_cidadao=?, id_agente=?, id_bairro=?, tipo_ocorrencia=?, descricao=?, data_hora=?, status_=? WHERE id_ocorrencia=?`;
        conexao.query(sql, [this.id_cidadao, this.id_agente, this.id_bairro, this.tipo_ocorrencia, this.descricao, this.data_hora, this.status_, id], callback);
    }
    static excluir(id, callback) {
        const sql = `DELETE FROM ocorrencia WHERE id_ocorrencia=?`;
        conexao.query(sql, [id], callback);
    }

}

module.exports = {

    Pessoa,
    Cidadao,
    Agente,
    Bairro,
    Ocorrencia

};