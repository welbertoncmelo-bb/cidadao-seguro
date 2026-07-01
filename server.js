const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "cidadao_seguro"
});

const express = require("express");
const path = require("path");

const {
    Cidadao,
    Agente,
    Bairro,
    Ocorrencia
} = require("./models/classes");

const app = express();
const porta = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));


//==========================================
// CADASTRAR CIDADÃO
//==========================================

app.post("/cadastrar-cidadao", (req, res) => {

    const {
        nome,
        cpf,
        email,
        telefone,
        endereco,
        data_nascimento
    } = req.body;

    const cidadao = new Cidadao(
        nome,
        cpf,
        email,
        telefone,
        endereco,
        data_nascimento
    );

    cidadao.cadastrar((erro) => {

        if (erro) {
            console.log(erro);
            return res.send("Erro ao cadastrar cidadão.");
        }

        res.redirect("/index.html?sucesso=true");

    });

});


//==========================================
// CADASTRAR AGENTE
//==========================================

app.post("/cadastrar-agente", (req, res) => {

    const {
        nome,
        cpf,
        email,
        telefone,
        matricula,
        cargo,
        turno
    } = req.body;

    const agente = new Agente(
        nome,
        cpf,
        email,
        telefone,
        matricula,
        cargo,
        turno
    );

    agente.cadastrar((erro) => {

        if (erro) {
            console.log(erro);
            return res.send("Erro ao cadastrar agente.");
        }

        res.redirect("/index.html?sucesso=true");

    });

});


//==========================================
// CADASTRAR BAIRRO
//==========================================

app.post("/cadastrar-bairro", (req, res) => {

    const {
        nome_bairro,
        zona,
        populacao_estimada,
        observacoes
    } = req.body;

    const bairro = new Bairro(
        nome_bairro,
        zona,
        populacao_estimada,
        observacoes
    );

    bairro.cadastrar((erro) => {

        if (erro) {
            console.log(erro);
            return res.send("Erro ao cadastrar bairro.");
        }

        res.redirect("/index.html?sucesso=true");

    });

});


//==========================================
// CADASTRAR OCORRÊNCIA
//==========================================

app.post("/cadastrar-ocorrencia", (req, res) => {

    const {

        id_cidadao,
        id_agente,
        id_bairro,
        tipo_ocorrencia,
        descricao,
        data_hora,
        status_

    } = req.body;

    const ocorrencia = new Ocorrencia(

        id_cidadao,
        id_agente,
        id_bairro,
        tipo_ocorrencia,
        descricao,
        data_hora,
        status_

    );

    ocorrencia.cadastrar((erro) => {

        if (erro) {
            console.log(erro);
            return res.send("Erro ao cadastrar ocorrência.");
        }

        res.redirect("/index.html?sucesso=true");

    });

});


//==========================================
// LISTAR CIDADÃOS
//==========================================

app.get("/buscar-cidadaos", (req, res) => {

    conexao.query(

        "SELECT id_cidadao, nome FROM cidadao ORDER BY nome",

        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultado);

        }

    );

});


//==========================================
// LISTAR AGENTES
//==========================================

app.get("/buscar-agentes", (req, res) => {

    conexao.query(

        "SELECT id_agente, nome FROM agente ORDER BY nome",

        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultado);

        }

    );

});


//==========================================
// LISTAR BAIRROS
//==========================================

app.get("/buscar-bairros", (req, res) => {

    conexao.query(

        "SELECT id_bairro, nome_bairro FROM bairro ORDER BY nome_bairro",

        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultado);

        }

    );

});


//==========================================
// BUSCAR OCORRÊNCIA
//==========================================

app.get("/buscar-ocorrencia/:id", (req, res) => {

    const id = req.params.id;

    const sql = `

        SELECT *

        FROM ocorrencia

        WHERE id_ocorrencia = ?

    `;

    conexao.query(sql, [id], (erro, resultado) => {

        if (erro) {
            return res.status(500).json({
                erro: "Erro ao consultar ocorrência."
            });
        }

        if (resultado.length == 0) {
            return res.status(404).json({
                erro: "Ocorrência não encontrada."
            });
        }

        res.json(resultado[0]);

    });

});

//Pesquisa - Consultar.
app.get("/listar-cidadaos", (req, res) => {

    const pesquisa = "%" + (req.query.pesquisa || "") + "%";

    const sql = `

        SELECT

            id_cidadao,

            nome,

            cpf,

            telefone

        FROM cidadao

        WHERE

            nome LIKE ?

            OR cpf LIKE ?

            OR telefone LIKE ?

        ORDER BY nome

    `;

    conexao.query(

        sql,

        [pesquisa, pesquisa, pesquisa],

        (erro, resultado) => {

            if (erro) {

                console.log(erro);

                return res.status(500).json(erro);

            }

            res.json(resultado);

        }

    );

});
app.get("/listar-agentes", (req, res) => {

    const pesquisa = "%" + (req.query.pesquisa || "") + "%";

    const sql = `

        SELECT

            id_agente,

            nome,

            cpf,

            telefone,

            cargo,

            turno

        FROM agente

        WHERE

            nome LIKE ?

            OR cpf LIKE ?

            OR telefone LIKE ?

            OR cargo LIKE ?

            OR turno LIKE ?

        ORDER BY nome

    `;

    conexao.query(sql, [pesquisa, pesquisa, pesquisa, pesquisa, pesquisa], (erro, resultado) => {

        if (erro) {

            console.log(erro);

            return res.status(500).json(erro);

        }

        res.json(resultado);

    });

});
app.get("/listar-bairros", (req, res) => {

    const pesquisa = "%" + (req.query.pesquisa || "") + "%";

    const sql = `

        SELECT

            id_bairro,

            nome_bairro,

            zona,

            populacao_estimada,

            observacoes

        FROM bairro

        WHERE

            nome_bairro LIKE ?

            OR zona LIKE ?

            OR observacoes LIKE ?

        ORDER BY nome_bairro

    `;

    conexao.query(sql, [pesquisa, pesquisa, pesquisa], (erro, resultado) => {

        if (erro) {

            console.log(erro);

            return res.status(500).json(erro);

        }

        res.json(resultado);

    });

});
app.get("/listar-ocorrencias", (req, res) => {

    const pesquisa = "%" + (req.query.pesquisa || "") + "%";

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
            ON c.id_cidadao = o.id_cidadao

        INNER JOIN agente a
            ON a.id_agente = o.id_agente

        INNER JOIN bairro b
            ON b.id_bairro = o.id_bairro

        WHERE

            c.nome LIKE ?

            OR a.nome LIKE ?

            OR b.nome_bairro LIKE ?

            OR o.tipo_ocorrencia LIKE ?

            OR o.status_ LIKE ?

            OR o.descricao LIKE ?

        ORDER BY o.id_ocorrencia DESC

    `;

    conexao.query(sql, [pesquisa, pesquisa, pesquisa, pesquisa, pesquisa, pesquisa], (erro, resultado) => {

        if (erro) {

            console.log(erro);

            return res.status(500).json(erro);

        }

        res.json(resultado);

    });

});
// ==========================================
// ROTAS DE EXCLUSÃO (DELETE)
// ==========================================
app.get("/excluir-cidadao/:id", (req, res) => {
    Cidadao.excluir(req.params.id, (erro) => {
        if (erro) return res.status(500).send("Erro ao excluir. Verifique se há ocorrências vinculadas.");
        res.redirect("/index.html?sucesso=true");
    });
});
app.get("/excluir-agente/:id", (req, res) => {
    Agente.excluir(req.params.id, (erro) => {
        if (erro) return res.status(500).send("Erro ao excluir. Verifique os vínculos do agente.");
        res.redirect("/index.html?sucesso=true");
    });
});
app.get("/excluir-bairro/:id", (req, res) => {
    Bairro.excluir(req.params.id, (erro) => {
        if (erro) return res.status(500).send("Erro ao excluir bairro com ocorrências.");
        res.redirect("/index.html?sucesso=true");
    });
});
app.get("/excluir-ocorrencia/:id", (req, res) => {
    Ocorrencia.excluir(req.params.id, (erro) => {
        if (erro) return res.status(500).send("Erro ao excluir ocorrência.");
        res.redirect("/index.html?sucesso=true");
    });
});

// ==========================================
// ROTAS DE EDIÇÃO (UPDATE)
// ==========================================
app.post("/editar-cidadao", (req, res) => {
    const { id, nome, cpf, email, telefone, endereco, data_nascimento } = req.body;
    const cidadao = new Cidadao(nome, cpf, email, telefone, endereco, data_nascimento);
    cidadao.atualizar(id, (erro) => {
        if (erro) return res.status(500).send("Erro ao atualizar.");
        res.redirect("/index.html?sucesso=true");
    });
});
app.post("/editar-agente", (req, res) => {
    const { id, nome, cpf, email, telefone, matricula, cargo, turno } = req.body;
    const agente = new Agente(nome, cpf, email, telefone, matricula, cargo, turno);
    agente.atualizar(id, (erro) => {
        if (erro) return res.status(500).send("Erro ao atualizar.");
        res.redirect("/index.html?sucesso=true");
    });
});
app.post("/editar-bairro", (req, res) => {
    const { id, nome_bairro, zona, populacao_estimada, observacoes } = req.body;
    const bairro = new Bairro(nome_bairro, zona, populacao_estimada, observacoes);
    bairro.atualizar(id, (erro) => {
        if (erro) return res.status(500).send("Erro ao atualizar.");
        res.redirect("/index.html?sucesso=true");
    });
});
app.post("/editar-ocorrencia", (req, res) => {
    const { id, id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status_ } = req.body;
    const ocorrencia = new Ocorrencia(id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status_);
    ocorrencia.atualizar(id, (erro) => {
        if (erro) return res.status(500).send("Erro ao atualizar.");
        res.redirect("/index.html?sucesso=true");
    });
});

// ==========================================
// ENDPOINTS DE BUSCA INDIVIDUAL (Para popular os formulários)
// ==========================================
app.get("/buscar-cidadao/:id", (req, res) => {
    conexao.query("SELECT * FROM cidadao WHERE id_cidadao = ?", [req.params.id], (e, r) => res.json(r[0]));
});
app.get("/buscar-agente/:id", (req, res) => {
    conexao.query("SELECT * FROM agente WHERE id_agente = ?", [req.params.id], (e, r) => res.json(r[0]));
});
app.get("/buscar-bairro/:id", (req, res) => {
    conexao.query("SELECT * FROM bairro WHERE id_bairro = ?", [req.params.id], (e, r) => res.json(r[0]));
});


//==========================================
// INICIAR SERVIDOR
//==========================================

app.listen(porta, () => {

    console.log(`Servidor rodando em http://localhost:${porta}`);

});