require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err);
        return;
    }
    console.log('Conectado ao banco de dados web_03tb!');
});

app.get('/produtos', (req, res) => {
    const sql = 'SELECT * FROM nicolas_produtos32tb ORDER BY criado_em DESC';

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Erro ao buscar produtos:', err);
            return res.status(500).json({ erro: 'Erro ao buscar produtos' });
        }
        res.json(results);
    });
});

app.post('/produtos', (req, res) => {
    const { nome, descricao, preco, categoria, imagem_url } = req.body;

    if (!nome || !preco || !categoria) {
        return res.status(400).json({ erro: 'Nome, preço e categoria são obrigatórios' });
    }

    const sql = 'INSERT INTO nicolas_produtos32tb (nome, descricao, preco, categoria, imagem_url) VALUES (?, ?, ?, ?, ?)';
    const valores = [nome, descricao || '', preco, categoria, imagem_url || ''];

    db.query(sql, valores, (err, result) => {
        if (err) {
            console.error('Erro ao cadastrar produto:', err);
            return res.status(500).json({ erro: 'Erro ao cadastrar produto' });
        }
        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso!',
            id: result.insertId
        });
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
